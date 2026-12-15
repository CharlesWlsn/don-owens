"use client";

import { useRef } from "react";
import { Atmosphere } from "@/components/motion/Atmosphere";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { AuthorPortrait } from "@/components/ui/AuthorPortrait";
import { TextLink } from "@/components/ui/Button";
import { author } from "@/content/site";
import { gsap, MQ} from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

export function AuthorTeaser() {
  const ref = useRef<HTMLElement>(null);

  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const frame = q("[data-portrait]")[0];
        gsap
          .timeline({ scrollTrigger: { trigger: frame, start: "top 80%", once: true } })
          .fromTo(
            frame,
            { clipPath: "inset(100% 0% 0% 0% round 2rem)" },
            { clipPath: "inset(0% 0% 0% 0% round 2rem)", duration: 1.6, ease: "expo.inOut" }
          )
          .from(q("[data-portrait-img]"), { scale: 1.35, duration: 2, ease: "expo.out" }, 0.2);

        gsap.to(frame, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id="author"
      data-theme="light"
      aria-labelledby="author-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-cloud-50 to-sky-100 py-24 text-ocean-900 md:py-36"
    >
      <Atmosphere kind="clouds" tone="pale" className="-z-10" />
      <div className="container-x grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <div data-portrait className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(14,58,92,0.55)]">
            <AuthorPortrait className="aspect-[4/5] w-full" />
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-ocean-700">04</span>
            <span className="h-px w-10 bg-sky-600/40" />
            <span className="eyebrow text-ocean-700">The author</span>
          </div>
          <SplitHeading
            id="author-title"
            className="mt-8 text-[clamp(2.2rem,4.4vw,4rem)] font-light leading-[1.05] tracking-[-0.015em] text-balance"
          >
            Engineer. Inventor. Lawyer. Now, an optimist with a plan.
          </SplitHeading>
          <Reveal>
            <p className="mt-8 max-w-xl text-[1.08rem] leading-relaxed text-ocean-900/80">{author.bioShort}</p>
          </Reveal>

          <Reveal stagger={0.1} className="mt-12 grid grid-cols-3 gap-6 border-t border-ocean-900/10 pt-8">
            {author.highlights.map((h) => (
              <div key={h.value}>
                <p className="display text-[clamp(0.85rem,1.4vw,1.1rem)] text-ocean-900">{h.value}</p>
                <p className="mt-2 text-sm leading-snug text-ocean-900/80">{h.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-10">
            <TextLink href="/about" className="text-ocean-900">
              More about Don
            </TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
