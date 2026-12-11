"use client";

import { useRef } from "react";
import { gsap, MQ, SplitText} from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  /** lines: masked line rise. words: word-by-word rise. chars: character stagger. */
  by?: "lines" | "words" | "chars";
  start?: string;
  delay?: number;
  id?: string;
  /** Above the fold: set up during hydration and stay hidden until then. */
  immediate?: boolean;
};

/** Headline that rises into view through a mask, split by line, word or character. */
export function SplitHeading({
  children,
  className,
  as: Tag = "h2",
  by = "lines",
  start = "top 85%",
  delay = 0,
  id,
  immediate = false,
}: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const split = SplitText.create(el, {
          type: by === "chars" ? "words,chars" : by === "words" ? "lines,words" : "lines",
          mask: by === "chars" ? "words" : "lines",
          autoSplit: true,
          // aria-label is only valid on headings; paragraphs keep their words readable as-is.
          aria: /^h\d$/.test(Tag) ? "auto" : "none",
          onSplit(self) {
            const targets = by === "chars" ? self.chars : by === "words" ? self.words : self.lines;
            return gsap.from(targets, {
              yPercent: 115,
              rotate: by === "lines" ? 2 : 0,
              duration: by === "chars" ? 0.9 : 1.2,
              ease: "expo.out",
              delay,
              stagger: by === "chars" ? 0.025 : by === "words" ? 0.05 : 0.1,
              scrollTrigger: { trigger: el, start, once: true },
            });
          },
        });
        return () => split.revert();
      });
    },
    { scope: ref },
    immediate
  );

  return (
    <Tag ref={ref} className={className} id={id} data-intro={immediate ? "" : undefined}>
      {children}
    </Tag>
  );
}
