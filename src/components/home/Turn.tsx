"use client";

import { useRef } from "react";
import { Atmosphere } from "@/components/motion/Atmosphere";
import { gsap, MQ, SplitText} from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

/**
 * The emotional pivot of the page. Pinned while the smog literally clears:
 * background, texture, and type cross from "helpless" to "hopeful".
 * Without motion it renders as a static dark-to-light gradient block.
 */
export function Turn() {
  const ref = useRef<HTMLElement>(null);

  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        el.dataset.animated = "true";
        const better = SplitText.create(q("[data-better]"), { type: "chars", mask: "chars", aria: "none" });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=220%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            onUpdate: (self) => {
              const next = self.progress > 0.5 ? "light" : "dark";
              if (el.dataset.theme !== next) el.dataset.theme = next;
            },
          },
        });

        // Line A arrives before the pin, so the pinned frame is never empty.
        gsap.from(q("[data-line-a] > *"), {
          y: 60,
          autoAlpha: 0,
          stagger: 0.12,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 65%", toggleActions: "play none none reverse" },
        });

        tl.to(q("[data-line-a]"), { y: -80, autoAlpha: 0, duration: 0.16, ease: "power2.in" }, 0.3)
          .to(q("[data-turn-smoke]"), { autoAlpha: 0, scale: 1.15, duration: 0.3 }, 0.28)
          .to(q("[data-turn-bg]"), { backgroundColor: "#49707b", duration: 0.16 }, 0.3)
          .to(q("[data-turn-bg]"), { backgroundColor: "#cfe6f3", duration: 0.16 }, 0.46)
          .fromTo(q("[data-turn-sky]"), { autoAlpha: 0, scale: 1.2 }, { autoAlpha: 1, scale: 1, duration: 0.34 }, 0.4)
          .fromTo(
            q("[data-turn-sun]"),
            { scale: 0.2, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, duration: 0.4, ease: "power2.out" },
            0.38
          )
          .from(q("[data-line-b-lead]"), { y: 40, autoAlpha: 0, duration: 0.12, ease: "power2.out" }, 0.5)
          .from(better.chars, { yPercent: 115, stagger: 0.012, duration: 0.14, ease: "power3.out" }, 0.54)
          .from(q("[data-line-b-body]"), { y: 30, autoAlpha: 0, duration: 0.12, ease: "power2.out" }, 0.66)
          .to({}, { duration: 0.2 });

        return () => {
          better.revert();
          delete el.dataset.animated;
          el.dataset.theme = "dark";
        };
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id="the-turn"
      data-theme="dark"
      aria-label="The turn: from helpless to hopeful"
      className="group/turn relative isolate overflow-hidden bg-gradient-to-b from-smog-950 via-[#49707b] to-cloud-50 data-[animated=true]:h-[100svh] data-[animated=true]:bg-none"
    >
      {/* Animated layers (only visible when pinned) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden group-data-[animated=true]/turn:block">
        <div data-turn-bg className="absolute inset-0 bg-smog-950" />
        <div data-turn-smoke className="absolute -inset-[5%] bg-[url(/textures/smoke.webp)] bg-cover bg-center">
          <Atmosphere kind="smoke" />
        </div>
        <div data-turn-sky className="absolute inset-0 invisible bg-[url(/textures/sky.webp)] bg-cover bg-center">
          <Atmosphere kind="clouds" />
        </div>
        <div
          data-turn-sun
          className="invisible absolute left-1/2 top-1/2 size-[140vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.55)_22%,rgba(230,242,249,0)_55%)]"
        />
      </div>

      <div className="container-x flex flex-col gap-[60vh] py-32 group-data-[animated=true]/turn:relative group-data-[animated=true]/turn:h-full group-data-[animated=true]/turn:gap-0 group-data-[animated=true]/turn:py-0">
        {/* Line A: the uncomfortable truth */}
        <div
          data-line-a
          className="mx-auto max-w-5xl text-center group-data-[animated=true]/turn:absolute group-data-[animated=true]/turn:inset-x-0 group-data-[animated=true]/turn:top-1/2 group-data-[animated=true]/turn:-translate-y-1/2"
        >
          <p className="eyebrow text-steel-300">02 · The turn</p>
          <p className="mt-8 text-[clamp(2rem,5vw,4.6rem)] font-light leading-[1.08] text-white text-balance">
            We are not going to stop burning fuel tomorrow.
          </p>
        </div>

        {/* Line B: the hopeful answer */}
        <div className="mx-auto max-w-6xl text-center group-data-[animated=true]/turn:absolute group-data-[animated=true]/turn:inset-x-0 group-data-[animated=true]/turn:top-1/2 group-data-[animated=true]/turn:-translate-y-1/2">
          <p data-line-b-lead className="display text-[clamp(1.4rem,3.2vw,2.8rem)] font-light text-ocean-900">
            So let&apos;s burn it
          </p>
          <p className="sr-only">Better.</p>
          <p
            data-better
            aria-hidden="true"
            className="display grad-text grad-sky mt-2 whitespace-nowrap text-[clamp(3.4rem,14vw,13rem)] font-light"
          >
            Better.
          </p>
          <p
            data-line-b-body
            className="mx-auto mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-ocean-900/80 text-pretty md:text-lg"
          >
            Burn Fuel Better is the practical middle path: cut the waste out of the fuel the world
            already burns, today, while the long-term energy transition catches up.
          </p>
        </div>
      </div>
    </section>
  );
}
