"use client";

import { useRef } from "react";
import { gsap, MQ} from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

type Props = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

/** Number that counts up from zero when it enters the viewport. Renders the final value server-side. */
export function Counter({ value, decimals = 0, prefix = "", suffix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    `${prefix}${n.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;

  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const state = { n: 0 };
        el.textContent = format(0);
        gsap.to(state, {
          n: value,
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = format(state.n);
          },
        });
        return () => {
          el.textContent = format(value);
        };
      });
    },
    { scope: ref }
  );

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}
