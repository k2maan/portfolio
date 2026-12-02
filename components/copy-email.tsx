"use client";

import { useState } from "react";
import { MailIcon } from "@/components/icons";

// Clicking copies the address instead of opening a mail app, and confirms it for a moment.
// "text" is the link in the hero's credit strip, whose label turns into the confirmation. "large" is
// the address set huge in Contact; it keeps the address in place and confirms beside it.
type Props = { email: string; variant?: "text" | "large" };

export default function CopyEmail({ email, variant = "text" }: Props) {
  const [copied, setCopied] = useState(false);
  // Bumped on every copy, so the burst replays even on a second click
  const [burst, setBurst] = useState(0);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Older browsers and non-secure pages: copy through a hidden text field instead
      const field = document.createElement("textarea");
      field.value = email;
      field.setAttribute("readonly", "");
      field.style.position = "absolute";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    setBurst((n) => n + 1);
    setTimeout(() => setCopied(false), 2000);
  }

  if (variant === "large") {
    return (
      <span className="contact-copy">
        <button type="button" className="contact-email" onClick={copy} title="Copy email address">
          {email}
          {burst > 0 && <Burst key={burst} />}
        </button>
        <span className="caption copy-status" aria-live="polite">
          {copied ? "Copied to clipboard" : ""}
        </span>
      </span>
    );
  }

  return (
    <button type="button" className="text-link copy-link" data-live={burst > 0 || undefined} onClick={copy} title={`Copy ${email}`}>
      <MailIcon />
      <span aria-live="polite" key={String(copied)} className="copy-label">
        {copied ? "Copied to clipboard" : email}
      </span>
      {burst > 0 && <Burst key={burst} />}
    </button>
  );
}

// A handful of dots, the same as the year strip's, pop out of the button when the address is copied
function Burst() {
  return (
    <span className="burst" aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <span key={i} style={{ "--a": `${i * (360 / 7) - 90}deg` } as React.CSSProperties} />
      ))}
    </span>
  );
}
