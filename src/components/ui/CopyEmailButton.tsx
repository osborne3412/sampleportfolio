"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "./Button";

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    // Fallback for browsers/contexts without the async clipboard API.
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  }
}

export function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy() {
    const ok = await copyText(email);
    if (!ok) return;
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${email}`}
        className={buttonClasses({ size: "lg", className: `justify-between gap-3 pr-1.5 ${className ?? ""}` })}
      >
        <span>{email}</span>
        <span
          aria-hidden
          className="flex h-8 items-center gap-1.5 rounded-[7px] bg-canvas/10 px-2.5 text-xs transition-colors duration-200 ease-out group-hover/btn:bg-canvas/20"
        >
          <span className="relative size-4">
            <Copy className={`absolute inset-0 transition duration-200 ease-out ${copied ? "scale-50 opacity-0" : ""}`} />
            <Check className={`absolute inset-0 transition duration-200 ease-out ${copied ? "" : "scale-50 opacity-0"}`} />
          </span>
          {copied ? "Copied" : "Copy"}
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </>
  );
}
