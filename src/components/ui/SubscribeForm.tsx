"use client";

import { useId, useRef, useState } from "react";
import { freeChapter } from "@/content/site";
import { gsap } from "@/lib/gsap";
import { ArrowRight, Check } from "./Icons";

type Status = "idle" | "loading" | "success" | "error";

export function SubscribeForm({
  tone = "dark",
  compact = false,
  cta = freeChapter.cta,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
  cta?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const id = useId();
  const successRef = useRef<HTMLDivElement>(null);
  const dark = tone === "dark";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setStatus("success");
      requestAnimationFrame(() => {
        if (successRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          gsap.from(successRef.current, { y: 16, autoAlpha: 0, duration: 0.8, ease: "expo.out" });
        }
      });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        role="status"
        className={`flex items-center gap-4 rounded-2xl p-5 ${
          dark ? "bg-white/8 text-white ring-1 ring-white/15" : "bg-white text-ocean-900 ring-1 ring-ocean-900/10"
        }`}
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-leaf-500 text-white">
          <Check className="size-5" />
        </span>
        <p className="text-[0.95rem] leading-snug">{freeChapter.success}</p>
      </div>
    );
  }

  const field = `h-14 w-full rounded-full px-6 text-[0.95rem] outline-none transition-[box-shadow,background-color] duration-300 ${
    dark
      ? "bg-white/8 text-white placeholder:text-white/60 ring-1 ring-white/15 focus:bg-white/12 focus:ring-sky-400"
      : "bg-white text-ocean-900 placeholder:text-ocean-900/40 ring-1 ring-ocean-900/12 focus:ring-sky-500"
  }`;

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div className={`flex flex-col gap-3 ${compact ? "sm:flex-row" : ""}`}>
        {!compact && (
          <div>
            <label htmlFor={`${id}-name`} className="sr-only">
              First name (optional)
            </label>
            <input
              id={`${id}-name`}
              name="firstName"
              type="text"
              autoComplete="given-name"
              placeholder="First name (optional)"
              className={field}
            />
          </div>
        )}
        <div className="flex-1">
          <label htmlFor={`${id}-email`} className="sr-only">
            Email address
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            aria-invalid={status === "error"}
            aria-describedby={status === "error" ? `${id}-error` : undefined}
            className={field}
          />
        </div>
        {/* Honeypot */}
        <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
          <label htmlFor={`${id}-company`}>Company</label>
          <input id={`${id}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="group/sub inline-flex h-14 shrink-0 items-center justify-center gap-3 rounded-full bg-cta px-7 text-[0.95rem] font-medium text-white shadow-[0_10px_40px_-12px_rgba(62,155,214,0.8)] transition-[background-color,transform] duration-300 hover:bg-cta-hover active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
        >
          {status === "loading" ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Sending…
            </>
          ) : (
            <>
              {cta}
              <ArrowRight className="size-[18px] transition-transform duration-500 ease-out-expo group-hover/sub:translate-x-1" />
            </>
          )}
        </button>
      </div>
      <p
        id={`${id}-error`}
        role="alert"
        className={`mt-3 min-h-5 pl-6 text-sm ${dark ? "text-[#ffb4a8]" : "text-[#b3261e]"}`}
      >
        {status === "error" ? error : ""}
      </p>
    </form>
  );
}
