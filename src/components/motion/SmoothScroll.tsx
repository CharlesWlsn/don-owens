"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useLayoutEffect, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  // Children's layout effects have run by now, so any above-the-fold element
  // that animates in has its starting state set. Release the pre-paint hide.
  useLayoutEffect(() => {
    document.documentElement.classList.remove("js-intro");
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const instance = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      anchors: { offset: -80 },
    });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // Expose for imperative use (e.g. scroll-to buttons) without prop drilling.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // New route: jump to top, or to the #hash target when the link has one
  // (e.g. /contact#free-chapter). Pins set up after the page transition can move
  // the target, so jump again once on the next ScrollTrigger refresh.
  useEffect(() => {
    if (!lenis) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) {
      lenis.scrollTo(0, { immediate: true, force: true });
      return;
    }
    // No offset: Lenis already honors the target's scroll-margin-top (scroll-mt-24).
    const jump = () => lenis.scrollTo(target, { immediate: true, force: true });
    const settle = () => {
      jump();
      ScrollTrigger.removeEventListener("refresh", settle);
    };
    jump();
    ScrollTrigger.addEventListener("refresh", settle);
    const stop = setTimeout(() => ScrollTrigger.removeEventListener("refresh", settle), 4000);
    return () => {
      clearTimeout(stop);
      ScrollTrigger.removeEventListener("refresh", settle);
    };
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
