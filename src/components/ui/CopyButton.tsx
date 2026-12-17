"use client";

import { useState } from "react";
import { specularColors } from "./Button";
import { Check, Copy } from "./Icons";
import SpecularButton from "./SpecularButton";

export function CopyButton({ text, label = "Copy", className = "" }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <SpecularButton
      size={null}
      radius={999}
      {...specularColors["outline-light"]}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard blocked: no-op */
        }
      }}
      className={`h-9 gap-2 px-4 text-xs tracking-wide ${className}`}
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </SpecularButton>
  );
}
