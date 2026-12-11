"use client";

import { useRef } from "react";
import { gsap, MQ} from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Animate direct children one after another instead of the wrapper as a whole. */
  stagger?: number;
  y?: number;
  delay?: number;
  start?: string;
  as?: "div" | "section" | "ul" | "ol" | "li" | "p" | "span" | "article" | "header" | "footer";
  /** Above the fold: set up during hydration and stay hidden until then. */
  immediate?: boolean;
} & Omit<React.HTMLAttributes<HTMLElement>, "children" | "className">;

/**
 * Fades and lifts content in when it scrolls into view.
 * Initial hidden state is applied by GSAP, so content stays visible without JS
 * and with reduced motion.
 */
export function Reveal({
  children,
  className,
  stagger,
  y = 40,
  delay = 0,
  start = "top 85%",
  as: Tag = "div",
  immediate = false,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const targets = stagger ? Array.from(el.children) : el;
        gsap.from(targets, {
          y,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          delay,
          stagger: stagger ?? 0,
          scrollTrigger: { trigger: el, start, once: true },
        });
      });
    },
    { scope: ref },
    immediate
  );

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={className} data-intro={immediate ? "" : undefined} {...rest}>
      {children}
    </Tag>
  );
}
