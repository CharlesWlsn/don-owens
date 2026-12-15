"use client";

import { useRef } from "react";
import { gsap, MQ, SplitText } from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

/**
 * Scroll choreography for /reviews. Wrap the review sections; elements opt in
 * with data attributes:
 *
 * - [data-rv-feature]   card unmasks (clip-path) and rises as it enters
 * - [data-rv-reveal]    children of the feature card that follow it in
 * - [data-rv-stars]     stars pop in one by one
 * - [data-rv-words]     words ink in, slate to navy, as you read down (scrubbed)
 * - [data-rv-press]     press card glides in from the side
 * - [data-rv-drift]     decorative element drifts slower than the page
 * - [data-rv-grid]      list whose cards tip up in a wave; on desktop its
 *                       columns drift at different speeds (scrubbed)
 *
 * Reduced motion: none of this runs, so everything renders static and visible.
 */
export function ReviewsMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const splits: SplitText[] = [];

        // Professional review card: unmask from the center, then its contents follow.
        q("[data-rv-feature]").forEach((card) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 85%", once: true } });
          tl.fromTo(
            card,
            { clipPath: "inset(12% 7% 0% 7% round 2rem)", y: 60 },
            // clearProps: a resting inset(0) clip would also cut off the card's shadow.
            { clipPath: "inset(0% 0% 0% 0% round 2rem)", y: 0, duration: 1.4, ease: "expo.out", clearProps: "clipPath" }
          ).from(
            card.querySelectorAll("[data-rv-reveal]"),
            { y: 24, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.08 },
            0.25
          );
          const stars = card.querySelector("[data-rv-stars]");
          if (stars) {
            const split = SplitText.create(stars, { type: "chars", aria: "none" });
            splits.push(split);
            tl.from(split.chars, { scale: 0, autoAlpha: 0, duration: 0.5, ease: "back.out(3)", stagger: 0.07 }, 0.55);
          }
        });

        // Quotes ink in word by word as they scroll through the reading zone: each word deepens
        // from slate to navy. Both ends pass WCAG AA (slate is 5.0:1 on white, 4.8:1 on cloud-50),
        // so dimmed words stay readable, unlike an opacity fade. Tweened through a CSS var.
        q("[data-rv-words]").forEach((text) => {
          const split = SplitText.create(text, { type: "words", aria: "none" });
          splits.push(split);
          split.words.forEach((w) => ((w as HTMLElement).style.color = "var(--rv-ink)"));
          gsap.fromTo(
            split.words,
            { "--rv-ink": "#5a7189" },
            {
              "--rv-ink": "#0e3a5c",
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: text, start: "top 80%", end: "bottom 50%", scrub: true },
            }
          );
        });

        q("[data-rv-press]").forEach((card) => {
          gsap.from(card, {
            x: 60,
            autoAlpha: 0,
            duration: 1.3,
            delay: 0.15,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });
        });

        q("[data-rv-drift]").forEach((mark) => {
          gsap.fromTo(
            mark,
            { yPercent: 40 },
            {
              yPercent: -40,
              ease: "none",
              scrollTrigger: { trigger: mark, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });

        // Reader cards tip up into place; each column starts a beat after the one to its left.
        q("[data-rv-grid]").forEach((grid) => {
          const items = Array.from(grid.children) as HTMLElement[];
          const lefts = [...new Set(items.map((li) => Math.round(li.offsetLeft)))].sort((a, b) => a - b);
          items.forEach((li) => {
            gsap.from(li.firstElementChild, {
              y: 70,
              rotateX: -12,
              transformPerspective: 900,
              transformOrigin: "50% 0%",
              autoAlpha: 0,
              duration: 1.2,
              delay: lefts.indexOf(Math.round(li.offsetLeft)) * 0.1,
              ease: "expo.out",
              scrollTrigger: { trigger: li, start: "top 90%", once: true },
            });
          });
        });

        return () => splits.forEach((s) => s.revert());
      });

      // Desktop only: grid columns drift at different speeds (outer columns shear, middle holds).
      mm.add(MQ.desktop, () => {
        q("[data-rv-grid]").forEach((grid) => {
          const items = Array.from(grid.children) as HTMLElement[];
          const amp = (li: HTMLElement) => {
            const lefts = [...new Set(items.map((x) => Math.round(x.offsetLeft)))].sort((a, b) => a - b);
            const mid = (lefts.length - 1) / 2;
            return (lefts.indexOf(Math.round(li.offsetLeft)) - mid) * 36;
          };
          items.forEach((li) => {
            gsap.fromTo(
              li,
              { y: () => -amp(li) },
              {
                y: () => amp(li),
                ease: "none",
                scrollTrigger: { trigger: grid, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
              }
            );
          });
        });
      });
    },
    { scope: ref }
  );

  return <div ref={ref}>{children}</div>;
}
