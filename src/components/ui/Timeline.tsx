"use client";

import { useRef } from "react";
import { gsap, MQ} from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

type Entry = { year: string; title: string; body: string };

/** Vertical career timeline whose spine draws itself as you scroll. */
export function Timeline({ items }: { items: readonly Entry[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          q("[data-spine]"),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 60%", scrub: true },
          }
        );
        q("[data-entry]").forEach((entry) => {
          gsap.from(entry, {
            autoAlpha: 0,
            x: 40,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: entry, start: "top 75%", once: true },
          });
          gsap.from(entry.querySelector("[data-dot]"), {
            scale: 0,
            duration: 0.8,
            ease: "back.out(3)",
            scrollTrigger: { trigger: entry, start: "top 70%", once: true },
          });
        });
      });
    },
    { scope: ref }
  );

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-ocean-900/10" />
      <span
        aria-hidden="true"
        data-spine
        className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-sky-500 to-ocean-900"
      />
      {items.map((item) => (
        <li key={item.title} data-entry className="relative pb-14 pl-12 last:pb-0 md:pl-16">
          <span
            data-dot
            aria-hidden="true"
            className="absolute left-0 top-1.5 size-[15px] rounded-full border-2 border-sky-500 bg-cloud-50"
          />
          <p className="eyebrow text-sky-600">{item.year}</p>
          <h3 className="mt-3 text-[1.5rem] font-light tracking-[-0.01em] text-ocean-900 md:text-[1.9rem]">
            {item.title}
          </h3>
          <p className="mt-3 max-w-xl text-[1.02rem] leading-relaxed text-ocean-900/70">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}
