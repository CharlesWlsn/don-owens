"use client";

import { useRef, useState } from "react";
import { TwoTone } from "@/components/home/TwoTone";
import { Atmosphere } from "@/components/motion/Atmosphere";
import { Check, Mail } from "@/components/ui/Icons";
import SpecularButton from "@/components/ui/SpecularButton";
import { contact } from "@/content/site";
import { gsap, MQ, SplitText } from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

/** Copy text, falling back to a hidden textarea where the async clipboard API is blocked. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

/**
 * Full-screen contact card: smog on the left blends into sky on the right, the text
 * switches from light to dark at the center (TwoTone, like the home hero), and the
 * email pill copies the address on click.
 */
export function ContactHero() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const reset = useRef<number | undefined>(undefined);

  const onCopy = async () => {
    if (!(await copyText(contact.email))) return;
    setCopied(true);
    window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => setCopied(false), 2400);
  };

  // Entrance: eyebrow fades in, the title's letters rise (both tone layers in lockstep),
  // then the lead and the email pill. Above the fold, so it sets up immediately.
  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const splits = q("[data-contact-title] [data-tone]").map((layer) =>
          SplitText.create(layer, { type: "chars", mask: "chars" })
        );
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(q("[data-intro='eyebrow']"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.1)
          .set(q("[data-intro='title']"), { autoAlpha: 1 }, 0.2)
          .from(splits.flatMap((s) => s.chars), { yPercent: 110, duration: 1.4, stagger: 0.04 }, 0.2)
          .fromTo(q("[data-intro='lead']"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.1 }, 0.7)
          .fromTo(q("[data-intro='email']"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 0.9);
        // The dark clouds themselves drift: the smoke texture slowly sways and swells,
        // like the home hero's smog, under the faster drifting smoke layers.
        gsap.to(q("[data-contact-smoke]"), {
          xPercent: 5,
          yPercent: -3,
          scale: 1.06,
          duration: 14,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        return () => splits.forEach((s) => s.revert());
      });
    },
    { scope: ref },
    true
  );

  return (
    <section
      ref={ref}
      data-theme="dark"
      aria-labelledby="contact-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden py-32"
      style={{ "--split": "50%" } as React.CSSProperties}
    >
      {/* Sky, full width underneath */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-sky-300">
        <div className="absolute inset-0 bg-[url(/textures/sky.webp)] bg-cover bg-center" />
        <Atmosphere kind="clouds" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/50 via-white/10 to-transparent" />
      </div>

      {/* Smog, fading into the sky across a narrow band at the center */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-smog-900 [mask-image:linear-gradient(90deg,#000_46%,transparent_54%)]"
      >
        {/* Oversized so the slow drift below never shows an edge. */}
        <div data-contact-smoke className="absolute -inset-[8%] bg-[url(/textures/smoke.webp)] bg-cover bg-center" />
        <Atmosphere kind="smoke" reverse />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-smog-900/70" />
      </div>

      <div className="relative w-full text-center">
        <TwoTone data-intro="eyebrow" lightClass="text-cloud-50" darkClass="text-ocean-900">
          <p className="eyebrow flex items-center justify-center gap-5 text-[0.85rem] tracking-[0.35em] md:gap-8 md:text-[1.15rem]">
            <span aria-hidden="true" className="h-px w-10 bg-current opacity-60 md:w-40" />
            {contact.eyebrow}
            <span aria-hidden="true" className="h-px w-10 bg-current opacity-60 md:w-40" />
          </p>
        </TwoTone>

        <h1 id="contact-title" className="sr-only">
          {contact.title}
        </h1>
        <div data-contact-title data-intro="title" aria-hidden="true" className="mt-8 md:mt-10">
          <TwoTone
            className="display font-light"
            lightClass="grad-text grad-silver-sky"
            darkClass="grad-text grad-ocean"
          >
            <span className="block whitespace-nowrap text-[14vw] leading-[0.9] md:text-[min(13vw,11rem)]">
              {contact.title}
            </span>
          </TwoTone>
        </div>

        <TwoTone data-intro="lead" className="mt-8 md:mt-10" lightClass="text-cloud-50" darkClass="text-ocean-900">
          {/* One sentence per line, as in the design. */}
          <p className="mx-auto max-w-[56rem] px-6 font-display text-[clamp(1rem,1.9vw,1.55rem)] leading-relaxed tracking-[0.06em] text-balance">
            {contact.lead.split(/(?<=\?) /).map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </TwoTone>

        <div data-intro="email" className="mt-12 flex flex-col items-center gap-4 px-5 md:mt-14">
          <SpecularButton
            onClick={onCopy}
            aria-label={`Copy email address ${contact.email}`}
            title="Click to copy"
            size={null}
            radius={999}
            lineColor="#ffffff"
            baseColor="#3e9bd6"
            textColor="#ffffff"
            className="h-16 max-w-full gap-0 pl-3 pr-7 transition-[filter] hover:brightness-110 md:h-[5.5rem] md:pl-4 md:pr-12"
            style={{ background: "linear-gradient(90deg, #0b1622 0%, #0e3a5c 45%, #1f78b4 100%)" }}
          >
            <span className="flex w-14 justify-center md:w-24">
              {copied ? <Check className="size-7 md:size-9" /> : <Mail className="size-7 md:size-9" />}
            </span>
            <span aria-hidden="true" className="mr-5 h-9 w-px bg-sky-400/70 md:mr-8 md:h-14" />
            <span className="truncate font-display text-[clamp(1.05rem,3.2vw,2rem)] tracking-[0.04em]">
              {contact.email}
            </span>
          </SpecularButton>
          <TwoTone lightClass="text-cloud-50/80" darkClass="text-ocean-900/80">
            <p className="text-sm tracking-wide" aria-live="polite">
              {copied ? "Copied to clipboard" : "Click to copy the email address"}
            </p>
          </TwoTone>
        </div>
      </div>
    </section>
  );
}
