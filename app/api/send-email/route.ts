import { Resend } from "resend";
import { profile } from "@/content/profile";
import { createPostOffice } from "@/lib/letter-server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function escapeText(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

let office: ReturnType<typeof createPostOffice> | undefined;

async function handle(request: Request) {
  if (!office) {
    const key = process.env.RESEND_API_KEY;
    if (!key)
      return Response.json(
        {
          error:
            "Letters are unavailable right now. You can copy my email address below.",
        },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    const resend = new Resend(key);
    const site = process.env.NEXT_PUBLIC_SITE_URL || "https://pedrosantos.dev";
    office = createPostOffice(
      process.env.CONTACT_SIGNING_SECRET || key,
      site,
      async ({ name, email, message }, idempotencyKey) => {
        // Keep retries byte-for-byte identical. The mail client already provides the received time.
        const { data, error } = await resend.emails.send(
          {
            from:
              process.env.RESEND_FROM_EMAIL ||
              "Contact Form <contact@mail.pedrosantos.dev>",
            to: [process.env.RESEND_TO_EMAIL || profile.email],
            replyTo: email,
            subject: "A letter to Belmonte from " + name,
            text: "Dear Pedro,\n\n" + message + "\n\n" + name + "\n" + email,
            html: `<div style="background:#10152d;padding:24px;color:#fff4db;font:16px/1.6 Arial,sans-serif">
          <div style="max-width:560px;margin:auto">
            <p style="color:#ffb174;letter-spacing:2px;font:14px monospace">BELMONTE · PORTUGAL</p>
            <div style="background:#fff4db;color:#171c35;padding:24px;border-top:6px solid #ffab78">
              <strong style="font: bold 24px Georgia,serif">Dear Pedro,</strong>
              <p style="white-space:pre-wrap;overflow-wrap:anywhere">${escapeText(message)}</p>
              <strong>${escapeText(name)}</strong><br>${escapeText(email)}
            </div>
            <p style="font-size:13px">Sent via pedrosantos.dev · Reply to write back.</p>
          </div></div>`,
          },
          { idempotencyKey, signal: AbortSignal.timeout(10000) },
        );
        if (error) console.warn("Letter not accepted by Resend", error.name);
        return !error && Boolean(data?.id);
      },
    );
  }
  return office(request);
}

export { handle as GET, handle as POST };
