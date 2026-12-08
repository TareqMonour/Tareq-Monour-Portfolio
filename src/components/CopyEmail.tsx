"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email, label }: { email: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const resetTimer = useRef<number | undefined>(undefined);
  const copyLabel = `Copy ${label.toLowerCase()} address`;

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copy() {
    window.clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      resetTimer.current = window.setTimeout(() => setStatus("idle"), 1500);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="copy-control">
      <button
        type="button"
        className="icon-button copy-email"
        data-copied={status === "copied" ? "" : undefined}
        onClick={copy}
        aria-label={copyLabel}
        title={copyLabel}
      >
        {status === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
      </button>
      <span className="contact-copy-status" data-visible={status !== "idle" ? "" : undefined} role="status">
        {status === "copied" ? "Copied" : status === "error" ? "Select the address to copy it manually." : ""}
      </span>
    </div>
  );
}
