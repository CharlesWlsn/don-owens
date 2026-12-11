"use client";

import { useRef } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";

let hasMounted = false;

/**
 * Re-mounts on every navigation. On client-side route changes, a smog curtain
 * lifts off the new page. The first page load skips it so nothing delays LCP.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const isNavigation = useRef(hasMounted);

  useGSAP(() => {
    const first = !isNavigation.current;
    hasMounted = true;
    if (first) return;
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      gsap
        .timeline({ onComplete: () => ScrollTrigger.refresh() })
        .set(curtain.current, { display: "block" })
        .fromTo(
          curtain.current,
          { clipPath: "inset(0 0 0% 0)" },
          { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }
        )
        .from(content.current, { y: 60, duration: 1.1, ease: "expo.out", clearProps: "transform" }, 0.25)
        .set(curtain.current, { display: "none" });
    });
  });

  return (
    <>
      <div
        ref={curtain}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] hidden bg-smog-950"
        style={{ backgroundImage: "url(/textures/smoke.webp)", backgroundSize: "cover" }}
      />
      <div ref={content}>{children}</div>
    </>
  );
}
