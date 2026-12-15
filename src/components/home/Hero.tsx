"use client";

import { useRef } from "react";
import { Atmosphere } from "@/components/motion/Atmosphere";
import { Book3D } from "@/components/ui/Book3D";
import { Button } from "@/components/ui/Button";
import { book } from "@/content/site";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";
import { TwoTone } from "./TwoTone";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      // ── Intro: smoke parts to reveal the sky, title rises, book spins in ──
      mm.add(MQ.motion, () => {
        const intro = q("[data-intro]");
        gsap.set(intro, { autoAlpha: 0 });
        document.documentElement.classList.remove("js-intro");

        // Each title line exists twice (light + dark layer); animate both in lockstep.
        const splitLayer = (tone: "light" | "dark") =>
          q(`[data-hero-title] [data-tone='${tone}'] [data-title-line]`).map((line) =>
            SplitText.create(line, { type: "chars", mask: "chars" })
          );
        const lightSplits = splitLayer("light");
        const darkSplits = splitLayer("dark");
        const splits = [...lightSplits, ...darkSplits];
        const charStagger = { yPercent: 110, duration: 1.4, stagger: 0.035 };

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo(el, { "--intro": "100%" }, { "--intro": "50%", duration: 2.2, ease: "expo.inOut" }, 0)
          .to(q("[data-intro='eyebrow']"), { autoAlpha: 1, duration: 1 }, 0.5)
          .set(q("[data-intro='title']"), { autoAlpha: 1 }, 0.55)
          .from(lightSplits.flatMap((x) => x.chars), charStagger, 0.55)
          .from(darkSplits.flatMap((x) => x.chars), charStagger, 0.55)
          .fromTo(
            q("[data-intro='col']"),
            { autoAlpha: 0, y: 30 },
            { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.12 },
            1.35
          )
          .to(q("[data-intro='cue']"), { autoAlpha: 1, duration: 1 }, 1.9);

        // Ambient drift
        gsap.to(q("[data-smoke]"), { xPercent: -4, yPercent: 2, duration: 16, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(q("[data-sky]"), { xPercent: 3, duration: 24, ease: "sine.inOut", yoyo: true, repeat: -1 });

        return () => splits.forEach((s) => s.revert());
      });

      // ── Scroll: the smog takes over, setting up "the problem" ──
      const scrollOut = (pin: boolean) => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: pin ? "+=90%" : "bottom top",
            scrub: 0.6,
            pin,
            anticipatePin: 1,
          },
        });
        tl.fromTo(el, { "--scroll": "0%" }, { "--scroll": "50%", immediateRender: false }, 0)
          .to(q("[data-hero-cols]"), { autoAlpha: 0, y: -40, duration: 0.4 }, 0)
          .to(q("[data-intro='cue']"), { autoAlpha: 0, duration: 0.15 }, 0)
          .to(q("[data-intro='eyebrow']"), { autoAlpha: 0, y: -30, duration: 0.25 }, 0)
          .to(q("[data-hero-title]"), { yPercent: -18, scale: 0.94, duration: 1 }, 0)
          .fromTo(
            q("[data-book-scroll]"),
            { rotationY: 0 },
            { rotationY: 30, y: -30, scale: 0.8, duration: 1, immediateRender: false },
            0
          )
          .to(q("[data-hero-book]"), { autoAlpha: 0, duration: 0.3 }, 0.7)
          .to(q("[data-sky]"), { scale: 1.12, duration: 1 }, 0)
          .to(q("[data-divider]"), { autoAlpha: 0, duration: 0.15 }, 0.85);
      };
      mm.add(MQ.desktop, () => scrollOut(true));
      mm.add(MQ.mobile, () => scrollOut(false));

      // Reduced motion: make sure nothing stays hidden.
      mm.add(MQ.reduce, () => {
        document.documentElement.classList.remove("js-intro");
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      data-hero
      data-theme="dark"
      className="relative isolate h-[100svh] min-h-[640px] overflow-hidden"
      aria-labelledby="hero-title"
    >
      {/* Sky */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden bg-sky-300">
        <div data-sky className="absolute -inset-[6%] bg-[url(/textures/sky.webp)] bg-cover bg-center" />
        <Atmosphere kind="clouds" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/60 via-white/10 to-transparent" />
      </div>

      {/* Smog, clipped to the left of the split */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 overflow-hidden bg-smog-900"
        style={{ clipPath: "inset(0 calc(100% - var(--split)) 0 0)" }}
      >
        <div data-smoke className="absolute -inset-[6%] bg-[url(/textures/smoke.webp)] bg-cover bg-center" />
        {/* Drifts toward the divider, so smog and clouds meet at the seam. */}
        <Atmosphere kind="smoke" reverse />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-smog-900" />
      </div>

      {/* Divider: a full-width layer translated by --split (transform, not left, so it never shifts layout) */}
      <div
        aria-hidden="true"
        data-divider
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ transform: "translateX(var(--split))" }}
      >
        <div className="absolute inset-y-0 left-0 w-px -translate-x-1/2 bg-white/60 shadow-[0_0_30px_6px_rgba(255,255,255,0.35)]" />
      </div>

      <div className="relative flex h-full flex-col items-center pt-[clamp(5.75rem,13vh,8.5rem)]">
        <TwoTone
          data-intro="eyebrow"
          className="eyebrow text-center"
          lightClass="text-steel-300"
          darkClass="text-ocean-700"
        >
          A new book by Don Owens
        </TwoTone>

        <h1 id="hero-title" className="sr-only">
          {book.title}: {book.subtitle}
        </h1>

        <div data-hero-title data-intro="title" aria-hidden="true" className="mt-4 w-full md:mt-5">
          <TwoTone
            className="display text-center font-light"
            lightClass="grad-text grad-silver"
            darkClass="grad-text grad-ocean"
          >
            <span data-title-line className="block text-[min(11.5vw,15vh)] md:text-[min(9.6vw,15vh)]">
              Burn Fuel
            </span>
          </TwoTone>
          <TwoTone
            className="display -mt-[0.04em] text-center font-light"
            lightClass="grad-text grad-silver-sky"
            darkClass="grad-text grad-sky"
          >
            <span data-title-line className="block text-[min(17vw,23vh)] md:text-[min(14.5vw,23vh)]">
              Better
            </span>
          </TwoTone>
        </div>

        <div className="container-x mt-[clamp(1rem,3vh,2rem)] grid w-full flex-1 grid-cols-1 items-start md:grid-cols-[1fr_auto_1fr] md:gap-12 lg:gap-16">
          {/* Left: helpless */}
          <div data-hero-cols className="hidden md:block">
            <div data-intro="col" className="ml-auto max-w-xs pt-10 text-right">
              <p className="display text-[1.35rem] text-white lg:text-[1.6rem]">From helpless</p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-steel-300">
                We&apos;re told it&apos;s too late, too expensive, too political. That story leaves most
                of us frozen.
              </p>
              <Button href={book.amazon.primary} className="mt-7" size="lg">
                Buy on Amazon
              </Button>
            </div>
          </div>

          {/* Book */}
          {/* Entrance runs in CSS (globals.css) so the cover paints before hydration. */}
          <div data-hero-book className="flex justify-center">
            <Book3D width="min(44vw, 28vh, 240px)" interactive priority />
          </div>

          {/* Right: hopeful */}
          <div data-hero-cols className="hidden md:block">
            <div data-intro="col" className="max-w-xs pt-10">
              <p className="display text-[1.35rem] text-ocean-900 lg:text-[1.6rem]">To hopeful</p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ocean-900/80">
                An engineer and lawyer&apos;s practical plan for the race against climate change,
                starting with the fuel we already burn.
              </p>
              <Button href="/contact#free-chapter" variant="ocean" className="mt-7" size="lg">
                Read chapter one free
              </Button>
            </div>
          </div>

          {/* Mobile copy + CTAs */}
          <div data-hero-cols className="md:hidden">
            <div data-intro="col" className="mt-12 flex flex-col items-center gap-3 px-2 text-center">
              <p className="mb-3 max-w-[20rem] rounded-2xl bg-smog-950/55 px-4 py-3 text-[0.95rem] leading-snug text-white backdrop-blur-md">
                From <strong className="font-semibold">helpless</strong> to{" "}
                <strong className="font-semibold text-sky-300">hopeful</strong> in the race against climate change.
              </p>
              <Button href={book.amazon.primary} className="w-full max-w-[20rem]" size="lg">
                Buy on Amazon
              </Button>
              <Button href="/contact#free-chapter" variant="light" className="w-full max-w-[20rem]" size="lg">
                Read chapter one free
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll cue (sits on the smog side) */}
        <div
          data-intro="cue"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-8 left-[clamp(1.25rem,4vw,3rem)] hidden items-center gap-4 text-white/55 md:flex"
        >
          <span className="relative block h-12 w-px overflow-hidden bg-white/20">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_ease-in-out_infinite] bg-white/80" />
          </span>
          <span className="eyebrow text-[0.6rem]">Scroll to begin</span>
        </div>
      </div>
    </section>
  );
}
