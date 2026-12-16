"use client";

import { Check, Copy, Link2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function CopyAction({
  email,
  showLabel = false,
}: {
  email?: string;
  showLabel?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const label = email ? "Copy email address" : "Copy link";
  const Icon = copied ? Check : email ? Copy : Link2;

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (manual) {
      input.current?.focus();
      input.current?.select();
    }
  }, [manual]);

  function dismiss() {
    setManual("");
    button.current?.focus();
  }

  async function copy() {
    const value = email || window.location.origin + window.location.pathname;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setManual("");
    } catch {
      setManual(value);
    }
  }

  return (
    <span
      className="copy-action"
      onKeyDown={(event) => {
        if (manual && event.key === "Escape") {
          event.preventDefault();
          dismiss();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setManual("");
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label={label}
        title={label}
        onClick={copy}
      >
        <Icon size={16} aria-hidden="true" />
        {(!email || showLabel) &&
          (copied ? "Copied!" : email ? "Copy email" : label)}
      </button>
      <span
        role="status"
        className={email && copied && !showLabel ? "copy-feedback" : "sr-only"}
      >
        {copied && (email ? "Email copied!" : "Link copied!")}
      </span>
      {manual && (
        <span className="manual-copy">
          <input
            ref={input}
            readOnly
            aria-label={email ? "Email address" : "Page address"}
            onFocus={(event) => event.target.select()}
            value={manual}
          />
          <button type="button" aria-label="Close" onClick={dismiss}>
            <X size={16} />
          </button>
        </span>
      )}
    </span>
  );
}
