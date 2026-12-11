"use client";

import { useState } from "react";
import { Check, Copy } from "./Icons";

export function CopyButton({ text, label = "Copy", className = "" }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard blocked: no-op */
        }
      }}
      className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-xs font-medium tracking-wide ring-1 transition-colors ${className}`}
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}
