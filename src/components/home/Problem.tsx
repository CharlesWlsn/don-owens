"use client";

import { useRef } from "react";
import { Atmosphere } from "@/components/motion/Atmosphere";
import { Counter } from "@/components/motion/Counter";
import { Parallax } from "@/components/motion/Parallax";
import { stats } from "@/content/site";
import { gsap, MQ, SplitText} from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

export function Problem() {
  const ref = useRef<HTMLElement>(null);

  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const statement = q("[data-statement]")[0] as HTMLElement;
        // Statement word tweens live in a context so a re-split (resize) can rebuild them cleanly.
        let words$: gsap.Context | undefined;

        const split = SplitText.create(statement, {
          type: "lines,words",
          mask: "lines",
          autoSplit: true,
          aria: "none",
          onSplit(self) {
            words$?.revert();
            // Line masks clip vertically for the rise; let them overflow sideways so the
            // drifting "we look away." is never cut off.
            self.masks.forEach((m) => ((m as HTMLElement).style.overflowX = "visible"));
            const all = self.words as HTMLElement[];
            const lit = all.filter((w) => !w.closest("[data-statement-muted]"));
            // The drift gets its own inline-block inside each word: the rise and the drift then
            // never write the same element's transform (sharing one, a re-split on resize let the
            // rise overwrite the drift).
            const muted = all
              .filter((w) => w.closest("[data-statement-muted]"))
              .map((w) => {
                const inner = document.createElement("span");
                inner.style.display = "inline-block";
                inner.append(...w.childNodes);
                w.append(inner);
                return inner;
              });

            words$ = gsap.context(() => {
              // Same reveal as the Praise quote (SplitHeading by="words"): each word rises once
              // through its line's mask as the statement enters.
              gsap.from(all, {
                yPercent: 115,
                duration: 1.2,
                ease: "expo.out",
                stagger: 0.05,
                scrollTrigger: { trigger: statement, start: "top 85%", once: true },
              });

              // Then words ink in as you read: steel-300 to white, tweened through a CSS var. The
              // text is large (30px+), so AA needs 3:1; steel-300 measures 3.3:1 on the brightest
              // drifting smoke behind it (7:1 typical). "we look away." stays steel by design.
              lit.forEach((w) => (w.style.color = "var(--ps-ink)"));
              gsap.fromTo(
                lit,
                { "--ps-ink": "#b3c1c5" },
                {
                  "--ps-ink": "#ffffff",
                  ease: "none",
                  stagger: 0.1,
                  scrollTrigger: { trigger: statement, start: "top 75%", end: "bottom 45%", scrub: true },
                }
              );

              // "we look away.": as the statement scrolls out, those words turn away, drifting right
              // one after another. Smaller on phones, where the phrase sits near the screen edge.
              gsap.fromTo(
                muted,
                { x: 0 },
                {
                  x: (i) => (16 + i * 22) * (window.innerWidth < 768 ? 0.4 : 1),
                  ease: "none",
                  scrollTrigger: { trigger: statement, start: "bottom 55%", end: "bottom 10%", scrub: true },
                }
              );
            });
          },
        });

        // The smog closes in: a dark vignette tightens around the section while you read it.
        // It only darkens the edges, so it can only raise text contrast.
        const vignette = q("[data-p-vignette]");
        gsap.set(vignette, { autoAlpha: 1 });
        gsap.fromTo(
          vignette,
          { scale: 1.6 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 85%", scrub: true } }
        );

        // Section label: the rule draws in, then "01" and "Helpless" slide in after it.
        gsap
          .timeline({ scrollTrigger: { trigger: q("[data-p-head]")[0], start: "top 85%", once: true } })
          .from(q("[data-p-rule]"), { scaleX: 0, transformOrigin: "left center", duration: 1.2, ease: "expo.inOut" })
          .from(q("[data-p-label]"), { x: -14, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.12 }, 0.2);

        gsap.from(q("[data-stat]"), {
          y: 50,
          autoAlpha: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.15,
          scrollTrigger: { trigger: q("[data-stats]")[0], start: "top 80%", once: true },
        });
        gsap.from(q("[data-stat-line]"), {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.6,
          ease: "expo.inOut",
          stagger: 0.15,
          scrollTrigger: { trigger: q("[data-stats]")[0], start: "top 80%", once: true },
        });

        return () => {
          words$?.revert();
          split.revert();
        };
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id="problem"
      data-theme="dark"
      aria-labelledby="problem-title"
      className="grain relative isolate overflow-hidden bg-smog-900 pb-28 pt-24 md:pb-40 md:pt-32"
    >
      <Parallax speed={20} className="absolute inset-x-0 -top-[20%] -z-10 h-[140%]">
        <div
          aria-hidden="true"
          className="size-full bg-[url(/textures/smoke.webp)] bg-cover bg-center opacity-70"
        />
      </Parallax>
      <Atmosphere kind="smoke" className="-z-10" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-smog-900 via-smog-950/30 to-smog-950"
      />
      {/* Closing-in vignette: hidden until GSAP runs it, so reduced motion keeps today's look. */}
      <div
        aria-hidden="true"
        data-p-vignette
        className="pointer-events-none invisible absolute -inset-[25%] -z-10 bg-[radial-gradient(ellipse_at_center,transparent_32%,rgba(13,19,20,0.88)_72%)]"
      />

      <div className="container-x">
        <div data-p-head className="flex items-center gap-4">
          <span data-p-label className="eyebrow text-steel-300">01</span>
          <span data-p-rule className="h-px w-10 bg-steel-400/40" />
          <h2 data-p-label id="problem-title" className="eyebrow text-steel-300">
            Helpless
          </h2>
        </div>

        <p
          data-statement
          className="mt-10 max-w-5xl text-[clamp(1.9rem,4.4vw,4rem)] font-light leading-[1.12] tracking-[-0.01em] text-white text-balance md:mt-14"
        >
          The headlines say it&apos;s already too late. The solutions sound expensive, distant, and
          political. So most of us do the only thing that feels possible:{" "}
          <span data-statement-muted className="text-steel-300">we look away.</span>
        </p>

        <div data-stats className="mt-20 grid gap-12 md:mt-28 md:grid-cols-3 md:gap-10">
          {stats.map((s) => (
            <div key={s.label} data-stat className="relative pt-8">
              <span
                data-stat-line
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/50 via-white/15 to-transparent"
              />
              <p className="display flex items-baseline gap-2 text-[clamp(3rem,6vw,5.2rem)] font-extralight text-white">
                <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                {s.unit && <span className="text-[0.3em] tracking-[0.2em] text-steel-300">{s.unit}</span>}
              </p>
              <p className="mt-4 max-w-xs text-[0.98rem] leading-relaxed text-steel-300">{s.label}</p>
              <a
                href={s.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-xs tracking-wide text-steel-400 underline decoration-steel-400/30 underline-offset-4 transition-colors hover:text-white"
              >
                Source: {s.source}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
