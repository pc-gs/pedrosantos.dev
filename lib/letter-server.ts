import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import { z } from "zod";
import { letterSchema, type Letter } from "./letter";

const minute = 60_000;
const minAge = 3_000;
const maxAge = 30 * minute;
const byteLimit = 32 * 1024;
const submission = letterSchema
  .extend({
    stamp: z.string().max(120),
    website: z.literal(""),
  })
  .strict();

type Send = (letter: Letter, idempotencyKey: string) => Promise<boolean>;

function reply(status: number, body: object, retry?: number) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...(retry ? { "Retry-After": String(Math.ceil(retry / 1000)) } : {}),
    },
  });
}

async function parseBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  let length = 0;
  const parts: Uint8Array[] = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > byteLimit) {
        await reader.cancel();
        return null;
      }
      parts.push(value);
    }
    return JSON.parse(Buffer.concat(parts).toString("utf8")) as unknown;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function sameSite(request: Request, site: string) {
  const host = request.headers.get("host");
  if (!host) return false;
  const target = new URL(site);
  const local =
    !process.env.K_SERVICE &&
    /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host);
  const origin = request.headers.get("origin");
  const source = request.headers.get("sec-fetch-site");
  if (source && source !== "same-origin") return false;
  if (!local && host !== target.host && host !== "www." + target.host)
    return false;
  // Same-origin GETs may omit Origin. The custom header precludes simple cross-origin requests.
  if (!origin)
    return request.method === "GET" && request.headers.get("x-letter") === "1";
  return origin === (local ? "http:" : target.protocol) + "//" + host;
}

// Cloud Run with a direct domain mapping. Do not trust a client-supplied prefix.
function visitor(request: Request) {
  const last = request.headers
    .get("x-forwarded-for")
    ?.split(",")
    .at(-1)
    ?.trim();
  return last && isIP(last) ? last : "unknown";
}

function suspicious(letter: Letter) {
  const randomToken = (s: string) =>
    s.length >= 12 &&
    !/\s/.test(s) &&
    (s.match(/[A-Z]/g)?.length ?? 0) >= 4 &&
    (s.match(/[a-z]/g)?.length ?? 0) >= 4;
  const [user, domain] = letter.email.toLowerCase().split("@");
  const padded =
    ["gmail.com", "googlemail.com"].includes(domain) &&
    user
      .split("+")[0]
      .split(".")
      .filter((part) => part.length === 1).length >= 4;
  return (
    padded ||
    randomToken(letter.message) ||
    randomToken(letter.name) ||
    /^[\d\s+().-]+$/.test(letter.message) ||
    (letter.message.match(/https?:\/\//gi)?.length ?? 0) > 5
  );
}

function mailbox(email: string) {
  const [user, domain] = email.toLowerCase().split("@");
  return ["gmail.com", "googlemail.com"].includes(domain)
    ? user.split("+")[0].replaceAll(".", "") + "@gmail.com"
    : email.toLowerCase();
}

export function createPostOffice(
  secret: string,
  site: string,
  send: Send,
  now = Date.now,
) {
  // Bounded sliding windows local to a single process. No raw email or IP is stored here.
  const history = new Map<string, number[]>();
  const hash = (value: string) =>
    createHmac("sha256", secret)
      .update("belmonte/v1/" + value)
      .digest("base64url");
  let sweepAt = 0;
  function limited(key: string, max: number, interval: number) {
    const time = now();
    if (time >= sweepAt) {
      for (const [k, hits] of history)
        if (hits[hits.length - 1] <= time - 15 * minute) history.delete(k);
      sweepAt = time + minute;
    }
    const id = hash(key);
    const hits = (history.get(id) || []).filter((t) => t > time - interval);
    if (hits.length >= max) return hits[0] + interval - time;
    if (history.size >= 4096 && !history.has(id)) return minute;
    history.set(id, [...hits, time]);
    return 0;
  }

  return async function handle(request: Request) {
    if (!sameSite(request, site))
      return reply(403, { error: "Please use the form on my site." });
    const ip = visitor(request);
    const wait = limited("requests/" + ip, 24, minute);
    if (wait)
      return reply(
        429,
        { error: "Too many requests. Please try again in a minute." },
        wait,
      );
    if (request.method === "GET") {
      const mark = now() + "." + randomBytes(18).toString("base64url");
      return reply(200, {
        stamp: mark + "." + hash("stamp/" + mark),
        minAge,
        maxAge,
      });
    }
    const invalid = () =>
      reply(400, {
        error: "Please check your letter or copy my email address below.",
      });
    if (
      request.headers
        .get("content-type")
        ?.split(";")[0]
        .trim()
        .toLowerCase() !== "application/json"
    )
      return reply(415, { error: "JSON required." });
    if (Number(request.headers.get("content-length")) > byteLimit)
      return reply(413, { error: "Letter too large." });
    const result = submission.safeParse(await parseBody(request));
    if (!result.success || suspicious(result.data)) return invalid();
    const { name, email, message, stamp } = result.data;
    const match = /^(\d{13})\.([\w-]{24})\.([\w-]{43})$/.exec(stamp);
    if (!match) return invalid();
    const [, issued, id, signature] = match;
    const expected = hash("stamp/" + issued + "." + id);
    if (!timingSafeEqual(Buffer.from(signature), Buffer.from(expected)))
      return invalid();
    const age = now() - Number(issued);
    if (age < minAge)
      return reply(
        425,
        { error: "Give the ink a moment to dry, then send again." },
        minAge - age,
      );
    if (age > maxAge)
      return reply(410, {
        error: "Your stamp expired. Send again with a fresh one.",
      });

    const retry =
      limited("ip/" + ip, 5, 15 * minute) ||
      limited("sender/" + mailbox(email), 3, 15 * minute) ||
      limited("outbox", 20, 15 * minute);
    if (retry)
      return reply(
        429,
        {
          error:
            "Too many letters. Try again in " +
            Math.ceil(retry / minute) +
            " min or copy my email address below.",
        },
        retry,
      );
    try {
      // The signed ID is also the provider's idempotency key across replicas and network retries.
      if (await send({ name, email, message }, "belmonte/" + id))
        return reply(200, { success: true });
    } catch {
      // Do not log request content, provider credentials or the sender's details.
    }
    return reply(502, {
      error:
        "I couldn’t confirm the send. Your draft is safe. Try again or copy my email address below.",
    });
  };
}
