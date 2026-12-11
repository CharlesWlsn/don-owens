"use client";

import { useRef } from "react";
import { gsap, MQ} from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Vertical travel in percent of the element's height across the full scroll pass. */
  speed?: number;
};

/** Moves content at a different rate than the scroll for depth. */
export function Parallax({ children, className, speed = 12 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          el,
          { yPercent: -speed / 2 },
          {
            yPercent: speed / 2,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
