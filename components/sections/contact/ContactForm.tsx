"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Mail, RotateCcw, X } from "lucide-react";
import { Blackbird } from "@/app/2027/blackbird";
import { letterSchema } from "@/lib/letter";
import "./stationery.css";

const endpoint = "/api/send-email";

async function stamp() {
  const response = await fetch(endpoint, {
    cache: "no-store",
    headers: { "X-Letter": "1" },
    signal: AbortSignal.timeout(8000),
  });
  const data = await response.json();
  if (!response.ok || !data.stamp)
    throw new Error(data.error || "Couldn’t get a stamp.");
  return {
    value: data.stamp as string,
    ready: Date.now() + data.minAge,
    expires: Date.now() + data.maxAge - 10000,
  };
}

function Delivery({ close }: { close: () => void }) {
  const [flight, setFlight] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    title.current?.focus();
  }, []);
  return (
    <div className="sent-card">
      <div key={flight} className="post-flight" aria-hidden="true">
        <div className="carrier">
          <Blackbird />
          <svg
            className="parcel"
            viewBox="0 0 24 18"
            shapeRendering="crispEdges"
          >
            <path fill="#342341" d="M0 0h24v18H0z" />
            <path fill="#ffc185" d="M1 1h22v16H1z" />
            <path
              fill="#bc503e"
              d="M1 3h4v2h3v2h8V5h3V3h4v3h-4v2h-3v2H8V8H5V6H1z"
            />
            <path
              fill="#fff2c3"
              d="M1 1h22v2h-4v2h-3v2H8V5H5V3H1zM2 15h3v-2h3v-2h8v2h3v2h3v2H2z"
            />
            <path fill="#d14a36" d="M10 7h4v5h-4z" />
          </svg>
        </div>
      </div>
      <div className="delivery-copy">
        <h2 id="post-title" tabIndex={-1} ref={title}>
          Letter sent!
        </h2>
        <p>The melro knows the way home. Thanks for writing to me.</p>
        <div className="post-actions">
          <button
            type="button"
            className="post-replay"
            onClick={() => setFlight((v) => v + 1)}
          >
            <RotateCcw size={15} /> Replay flight
          </button>
          <button type="button" className="post-send" onClick={close}>
            Back to Belmonte
          </button>
        </div>
      </div>
    </div>
  );
}

export function ContactForm({
  email,
  autoOpen = false,
}: {
  email: string;
  autoOpen?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const ticket = useRef<ReturnType<typeof stamp> | null>(null);
  const sending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function getStamp() {
    const job = stamp();
    ticket.current = job;
    // Prefetch on opening. If the network fails, retry on submit.
    job.catch(() => {
      if (ticket.current === job) ticket.current = null;
    });
    return job;
  }

  const open = useCallback(() => {
    if (!dialog.current || dialog.current.open) return;
    if (!ticket.current) getStamp();
    dialog.current.showModal();
    form.current?.querySelector("textarea")?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (autoOpen) open();
  }, [autoOpen, open]);

  function close() {
    dialog.current?.close();
    if (sent) {
      setSent(false);
      ticket.current = null;
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const values = new FormData(event.currentTarget);
    const parsed = letterSchema.safeParse({
      name: values.get("name"),
      email: values.get("email"),
      message: values.get("message"),
    });
    if (!parsed.success) {
      const first = parsed.error.issues[0];
      setError(first.message);
      form.current
        ?.querySelector<HTMLElement>('[name="' + first.path[0] + '"]')
        ?.focus();
      return;
    }
    setError("");
    sending.current = true;
    setBusy(true);
    try {
      let mark = await (ticket.current ?? getStamp());
      if (Date.now() >= mark.expires) mark = await getStamp();
      if (mark.ready > Date.now())
        await new Promise((resolve) =>
          setTimeout(resolve, mark.ready - Date.now()),
        );
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(16000),
        body: JSON.stringify({
          ...parsed.data,
          website: values.get("website"),
          stamp: mark.value,
        }),
      });
      const result = await response.json();
      if (response.status === 410) ticket.current = null;
      if (!response.ok || result.success !== true) {
        setError(
          result.error || "Something went wrong. Please try again or email me.",
        );
        return;
      }
      setSent(true);
      form.current?.reset();
      if (dialog.current) dialog.current.scrollTop = 0;
    } catch (reason) {
      const message =
        reason instanceof Error && reason.name === "Error"
          ? reason.message
          : "";
      setError(
        message ||
          "I couldn’t confirm the send. Your letter is still here. Please try again.",
      );
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }
  return (
    <>
      <button
        className="post-open"
        type="button"
        onClick={open}
        aria-haspopup="dialog"
      >
        <Mail size={18} aria-hidden="true" />{" "}
        {sent
          ? "Letter sent! Watch the flight"
          : busy
            ? "Sending…"
            : "Write me a letter"}
      </button>
      <dialog
        className="postbox"
        aria-labelledby="post-title"
        ref={dialog}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <button
          type="button"
          className="post-close"
          aria-label="Close letter"
          onClick={close}
        >
          <X size={21} />
        </button>
        {sent ? (
          <Delivery close={close} />
        ) : (
          <form
            className="stationery"
            ref={form}
            onSubmit={submit}
            aria-busy={busy}
            onInput={() => {
              if (error) setError("");
            }}
          >
            <div className="airmail" aria-hidden="true"></div>
            <div className="postmark" aria-hidden="true">
              <div className="postage"></div>
              <svg
                width="84"
                height="52"
                viewBox="0 0 84 52"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="58" cy="26" r="24" />
                <circle cx="58" cy="26" r="19" />
                <path d="M0 17q8-5 18 0t18 0M0 24q8-5 18 0t18 0M0 31q8-5 18 0t18 0" />
                <path d="M48 22h20m-20 8h20" />
              </svg>
            </div>
            <p className="post-address">Belmonte, Portugal</p>
            <h2 id="post-title">
              <label htmlFor="letter-body">Dear Pedro,</label>
            </h2>
            <textarea
              id="letter-body"
              rows={5}
              name="message"
              aria-label="Your message"
              minLength={10}
              maxLength={5000}
              required
              placeholder="I wish there were a button for…"
              readOnly={busy}
            />
            <div className="signature">
              <label>
                Your name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  readOnly={busy}
                />
              </label>
              <label>
                Your email
                <input
                  name="email"
                  autoComplete="email"
                  type="email"
                  maxLength={254}
                  required
                  readOnly={busy}
                />
              </label>
            </div>
            <label className="post-trap" aria-hidden="true">
              Website
              <input
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
            {error && (
              <p className="post-error" role="alert">
                {error}
              </p>
            )}
            <div className="post-actions">
              <a href={"mailto:" + email}>Use email instead</a>
              <button type="submit" className="post-send" disabled={busy}>
                {busy ? "Sending…" : "Send letter"}{" "}
                <Mail size={17} aria-hidden="true" />
              </button>
            </div>
            <div className="airmail" aria-hidden="true"></div>
          </form>
        )}
      </dialog>
    </>
  );
}
