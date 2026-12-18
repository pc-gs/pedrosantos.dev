"use client";

import { Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CopyAction } from "@/app/2027/copy-action";
import type { ContactForm, LetterStatus } from "./ContactForm";

export function EmailMe({
  email,
  autoOpen = false,
}: {
  email: string;
  autoOpen?: boolean;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(autoOpen);
  const [Form, setForm] = useState<typeof ContactForm | null>(null);
  const [failed, setFailed] = useState(false);
  const [status, setStatus] = useState<LetterStatus>("idle");
  const loading = open && !Form;

  useEffect(() => {
    if (!loading) return;
    let cancelled = false;
    import("./ContactForm")
      .then(({ ContactForm }) => {
        if (!cancelled) setForm(() => ContactForm);
      })
      .catch(() => {
        if (cancelled) return;
        setFailed(true);
        setOpen(false);
      });
    return () => {
      cancelled = true;
    };
  }, [loading]);

  return (
    <>
      <div className="email-contact">
        <button
          className="post-open"
          ref={trigger}
          type="button"
          onClick={() => {
            setFailed(false);
            setOpen(true);
          }}
          aria-haspopup="dialog"
          aria-busy={loading}
        >
          <Mail size={18} aria-hidden="true" />{" "}
          {loading
            ? "Opening…"
            : status === "sent"
              ? "Letter sent!"
              : status === "sending"
                ? "Sending…"
                : "Email me"}
        </button>
        <CopyAction email={email} />
        <noscript>{email}</noscript>
      </div>
      {failed && (
        <span role="alert">
          Couldn’t open the letter. Try again or copy my email.
        </span>
      )}
      {/* Keep the loaded form mounted so closing it preserves an unfinished letter. */}
      {Form && (
        <Form
          email={email}
          opened={open}
          status={status}
          setStatus={setStatus}
          onClose={() => {
            setOpen(false);
            trigger.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </>
  );
}
