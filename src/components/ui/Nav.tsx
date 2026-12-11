"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { book, nav } from "@/content/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { useLenis } from "@/components/motion/SmoothScroll";
import { ArrowUpRight } from "./Icons";
import { Wordmark } from "./Wordmark";

/**
 * Floating pill nav. Reads the `data-theme` of whatever section sits under it,
 * so it stays legible as the page moves from smog to sky.
 */
export function Nav() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    const probe = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > lastY + 2);
      if (y < lastY - 2) setHidden(false);
      lastY = y;
      const header = headerRef.current;
      const probeY = header ? header.getBoundingClientRect().bottom - 24 : 48;
      const stack = document.elementsFromPoint(window.innerWidth / 2, probeY);
      const section = stack
        .map((el) => (el as HTMLElement).closest<HTMLElement>("[data-theme]"))
        .find((el) => el && !header?.contains(el));
      if (section) setTheme(section.dataset.theme === "light" ? "light" : "dark");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(probe);
    };
    probe();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Sections can flip their own theme mid-scroll (the "turn").
    const mo = new MutationObserver(onScroll);
    mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mo.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // Close the menu on route change.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  // Lock scroll while the menu is open.
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  useGSAP(
    () => {
      const menu = menuRef.current;
      if (!menu || !open) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from(menu.querySelectorAll("[data-menu-item]"), {
          yPercent: 120,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.06,
          delay: 0.1,
        });
        gsap.from(menu, { clipPath: "inset(0 0 100% 0)", duration: 0.7, ease: "expo.inOut" });
      });
    },
    { dependencies: [open] }
  );

  const light = theme === "light" && !open;

  return (
    <>
      <header
        ref={headerRef}
        data-theme={light ? "light" : "dark"}
        className={`group/nav fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="container-x pt-3 md:pt-4">
          <nav
            aria-label="Primary"
            className={`flex h-14 items-center justify-between rounded-full pl-5 pr-2 transition-[background-color,box-shadow,color,border-color] duration-500 md:h-16 md:pl-7 ${
              light
                ? "border border-ocean-900/10 bg-white/70 text-ocean-900 shadow-[0_8px_30px_-12px_rgba(14,58,92,0.25)] backdrop-blur-xl"
                : `border border-white/10 text-white backdrop-blur-xl ${
                    scrolled || open ? "bg-smog-950/70" : "bg-smog-950/35"
                  }`
            }`}
          >
            <Link href="/" aria-label="Burn Fuel Better, home" className="py-2">
              <Wordmark />
            </Link>

            <ul className="hidden items-center gap-1 md:flex">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative rounded-full px-4 py-2 text-[0.82rem] tracking-wide transition-colors ${
                        active
                          ? light
                            ? "bg-ocean-900/8 text-ocean-900"
                            : "bg-white/10 text-white"
                          : light
                            ? "text-ocean-900/70 hover:text-ocean-900"
                            : "text-white/70 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href={book.amazon.primary}
                target="_blank"
                rel="noopener noreferrer"
                className="group/buy hidden h-10 items-center gap-2 rounded-full bg-cta px-5 text-[0.8rem] font-medium text-white transition-colors hover:bg-cta-hover sm:inline-flex md:h-11"
              >
                Buy the book
                <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover/buy:-translate-y-0.5 group-hover/buy:translate-x-0.5" />
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="relative flex size-10 items-center justify-center rounded-full md:hidden"
              >
                <span
                  className={`absolute h-px w-5 bg-current transition-transform duration-500 ease-out-expo ${
                    open ? "rotate-45" : "-translate-y-1"
                  }`}
                />
                <span
                  className={`absolute h-px w-5 bg-current transition-transform duration-500 ease-out-expo ${
                    open ? "-rotate-45" : "translate-y-1"
                  }`}
                />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {open && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-smog-950 px-6 pb-10 pt-28 text-white md:hidden"
          style={{ backgroundImage: "url(/textures/smoke.webp)", backgroundSize: "cover" }}
        >
          <ul className="flex flex-col gap-2">
            {[{ label: "Home", href: "/" }, ...nav].map((item) => (
              <li key={item.href} className="overflow-hidden">
                <Link
                  data-menu-item
                  href={item.href}
                  className="display block py-2 text-[2.1rem] text-white/90 hover:text-sky-300"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="overflow-hidden">
            <a
              data-menu-item
              href={book.amazon.primary}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center gap-2 rounded-full bg-cta text-white"
            >
              Buy on Amazon <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
