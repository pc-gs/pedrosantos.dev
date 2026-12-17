"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Mail, RotateCcw, X } from "lucide-react";
import { CopyAction } from "@/app/2027/copy-action";
import { Letterhead, Quill, PaperRoll, SealedLetter } from "./LetterArt";
import { letterSchema } from "@/lib/letter";
import "./stationery.css";
import "./delivery.css";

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
  const scene = useRef<HTMLDivElement>(null);

  // The dialog folds the paper. The actual bird on Pedro's shoulder carries it.
  useLayoutEffect(() => {
    const paper = scene.current;
    if (!paper) return;
    const perch = paper
      .closest(".homeward")
      ?.querySelector<HTMLElement>(".perch-shoulder");
    if (!perch) return;
    const alignLetter = () => {
      const sheet = paper.getBoundingClientRect();
      const bird = perch.getBoundingClientRect();
      // Beak in the 64 × 48 Melro viewBox. Only the inner span moves in flight.
      perch.style.setProperty(
        "--pickup-x",
        `${sheet.left + sheet.width / 2 - bird.left - (bird.width * 48) / 64}px`,
      );
      perch.style.setProperty(
        "--pickup-y",
        `${sheet.top + sheet.height / 2 - 20 - bird.top - (bird.height * 22) / 48}px`,
      );
    };
    alignLetter();
    perch.classList.add("carrying");
    const observer = new ResizeObserver(alignLetter);
    observer.observe(paper);
    observer.observe(perch);
    return () => {
      observer.disconnect();
      perch.classList.remove("carrying");
      perch.style.removeProperty("--pickup-x");
      perch.style.removeProperty("--pickup-y");
    };
  }, [flight]);

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
  }, [flight]);
  return (
    <div className="sent-card" ref={scene}>
      <Fragment key={flight}>
        <SealedLetter />
        <div className="delivery-copy">
          <h2 id="post-title" tabIndex={-1} ref={title}>
            Letter sent!
          </h2>
          <p>Thanks for writing. The melro knows the way home.</p>
          <div className="post-actions">
            <button
              type="button"
              className="post-replay"
              onClick={() => setFlight((v) => v + 1)}
            >
              <RotateCcw size={15} aria-hidden="true" /> Replay flight
            </button>
            <button type="button" className="post-send" onClick={close}>
              Back to Belmonte
            </button>
          </div>
        </div>
      </Fragment>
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
  const trigger = useRef<HTMLButtonElement>(null);
  const ticket = useRef<ReturnType<typeof stamp> | null>(null);
  const sending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [opened, setOpened] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const errorNotice = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (error && dialog.current?.open)
      errorNotice.current?.scrollIntoView({ block: "nearest" });
  }, [error]);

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
    setOpened(true);
    if (
      !dialog.current.classList.contains("dispatched") &&
      window.matchMedia("(pointer:fine)").matches
    ) {
      form.current?.querySelector("textarea")?.focus({ preventScroll: true });
    }
  }, []);
  useEffect(() => {
    if (autoOpen) open();
  }, [autoOpen, open]);

  function close() {
    dialog.current?.close();
    setOpened(false);
    trigger.current?.focus({ preventScroll: true });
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
      if (response.status === 410 || response.status === 400)
        ticket.current = null;
      if (!response.ok || result.success !== true) {
        setError(
          result.error || "Please try again or copy my email address below.",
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
      <div className="email-contact">
        <button
          className="post-open"
          ref={trigger}
          type="button"
          onClick={open}
          aria-haspopup="dialog"
        >
          <Mail size={18} aria-hidden="true" />{" "}
          {sent ? "Letter sent!" : busy ? "Sending…" : "Email me"}
        </button>
        <CopyAction email={email} />
        <noscript>{email}</noscript>
      </div>
      <dialog
        className={sent ? "postbox dispatched" : "postbox"}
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
          <X size={21} aria-hidden="true" />
        </button>
        <div className="scroll-frame">
          <div className="writing-scroll" inert={sent}>
            <PaperRoll edge="upper" />
            <PaperRoll edge="lower" />
            <form
              className="stationery"
              ref={form}
              onSubmit={submit}
              aria-busy={busy}
              onInput={() => {
                if (error) setError("");
              }}
            >
              <Letterhead active={!sent} />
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
                <p className="post-error" ref={errorNotice} role="alert">
                  {error}
                </p>
              )}
              <div className="post-actions">
                <CopyAction email={email} showLabel />
                <button
                  type="submit"
                  className="post-send"
                  aria-disabled={busy}
                  aria-live="polite"
                >
                  <Quill /> {busy ? "Sending…" : "Send letter"}
                </button>
              </div>
            </form>
          </div>
          {sent && opened && <Delivery close={close} />}
        </div>
      </dialog>
    </>
  );
}
