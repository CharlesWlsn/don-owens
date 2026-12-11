"use client";

import Image from "next/image";
import { useRef } from "react";
import { book } from "@/content/site";
import { gsap, MQ} from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

type Props = {
  /** CSS width of the book, e.g. "clamp(180px, 18vw, 260px)". Height follows the 2:3 cover ratio. */
  width?: string;
  className?: string;
  /** Follow the pointer with a subtle tilt. */
  interactive?: boolean;
  /** Gentle idle float. */
  float?: boolean;
  priority?: boolean;
  /** Resting rotation in degrees. Positive shows the spine. */
  rotate?: number;
  shadow?: "dark" | "light";
};

/**
 * A CSS 3D paperback built from the flat cover image: front, spine, page block,
 * top edge, and back. Wrappers are nested so scroll, pointer tilt, and idle
 * float can animate independently:
 *   [data-book-scroll] → scroll-driven moves from parent sections
 *   [data-book-tilt]   → pointer tilt
 *   [data-book-float]  → idle float
 */
export function Book3D({
  width = "clamp(180px, 18vw, 260px)",
  className = "",
  interactive = false,
  float = true,
  priority = false,
  rotate = 24,
  shadow = "dark",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        if (float) {
          gsap.to(el.querySelector("[data-book-float]"), {
            y: -12,
            rotateZ: 0.6,
            duration: 3.2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }
      });

      if (interactive) {
        mm.add(`${MQ.desktop} and (hover: hover)`, () => {
          const tilt = el.querySelector("[data-book-tilt]");
          const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.9, ease: "power3.out" });
          const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.9, ease: "power3.out" });
          const onMove = (e: PointerEvent) => {
            const x = e.clientX / window.innerWidth - 0.5;
            const y = e.clientY / window.innerHeight - 0.5;
            ry(x * 22);
            rx(-y * 12);
          };
          const onLeave = () => {
            rx(0);
            ry(0);
          };
          window.addEventListener("pointermove", onMove, { passive: true });
          document.addEventListener("pointerleave", onLeave);
          return () => {
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerleave", onLeave);
          };
        });
      }
    },
    { scope: ref }
  );

  const style = {
    "--w": width,
    "--h": `calc(var(--w) * 1.5)`,
    "--t": `calc(var(--w) * 0.11)`,
    width: "var(--w)",
    height: "var(--h)",
    perspective: "1800px",
  } as React.CSSProperties;

  const preserve = { transformStyle: "preserve-3d" } as React.CSSProperties;

  return (
    <div ref={ref} className={`relative ${className}`} style={style}>
      {/* Ground shadow */}
      <div
        aria-hidden="true"
        data-book-shadow
        className={`absolute -bottom-[12%] left-1/2 h-[10%] w-[110%] -translate-x-1/2 rounded-[50%] blur-2xl ${
          shadow === "dark" ? "bg-black/60" : "bg-ocean-950/35"
        }`}
      />
      <div data-book-scroll className="absolute inset-0" style={preserve}>
        <div data-book-tilt className="absolute inset-0" style={preserve}>
          <div data-book-float className="absolute inset-0" style={preserve}>
            <div
              className="absolute inset-0"
              style={{ ...preserve, transform: `rotateY(${rotate}deg) rotateX(4deg)` }}
            >
              {/* Front cover */}
              <div
                className="absolute inset-0 overflow-hidden rounded-r-[3px] rounded-l-[1px] bg-smog-800"
                style={{ transform: "translateZ(calc(var(--t) / 2))", backfaceVisibility: "hidden" }}
              >
                <Image
                  src={book.cover.src}
                  alt={`${book.title} by Don Owens, book cover`}
                  fill
                  priority={priority}
                  sizes="(min-width: 768px) 22vw, 50vw"
                  className="object-cover"
                />
                {/* Hinge crease and sheen */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-[6%] bg-gradient-to-r from-black/45 via-white/10 to-transparent" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/25 mix-blend-overlay" />
              </div>

              {/* Spine (left face) */}
              <div
                className="absolute top-0 flex items-center justify-between overflow-hidden bg-gradient-to-b from-smog-700 via-smog-800 to-[#49707b] py-[8%]"
                style={{
                  width: "var(--t)",
                  height: "var(--h)",
                  left: "calc(var(--w) / 2 - var(--t) / 2)",
                  transform: "rotateY(-90deg) translateZ(calc(var(--w) / 2))",
                  flexDirection: "column",
                }}
              >
                <span
                  className="font-display text-[calc(var(--t)*0.34)] tracking-[0.2em] text-white/90"
                  style={{ writingMode: "vertical-rl" }}
                >
                  BURN FUEL <span className="text-sky-300">BETTER</span>
                </span>
                <span
                  className="font-display text-[calc(var(--t)*0.3)] tracking-[0.25em] text-white/80"
                  style={{ writingMode: "vertical-rl" }}
                >
                  DON OWENS
                </span>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/30" />
              </div>

              {/* Page block (right face) */}
              <div
                className="absolute top-[0.6%]"
                style={{
                  width: "var(--t)",
                  height: "98.8%",
                  left: "calc(var(--w) / 2 - var(--t) / 2)",
                  transform: "rotateY(90deg) translateZ(calc(var(--w) / 2 - 2px))",
                  background:
                    "repeating-linear-gradient(90deg, #f3efe6 0 1px, #e4ded1 1px 2px), linear-gradient(90deg, #d9d2c3, #fbf8f1)",
                  backgroundBlendMode: "multiply",
                }}
              />

              {/* Top edge */}
              <div
                className="absolute left-0"
                style={{
                  width: "calc(var(--w) - 2px)",
                  height: "var(--t)",
                  top: "calc(var(--h) / 2 - var(--t) / 2)",
                  transform: "rotateX(90deg) translateZ(calc(var(--h) / 2 - 1px))",
                  background: "repeating-linear-gradient(0deg, #f3efe6 0 1px, #e1dacb 1px 2px)",
                }}
              />

              {/* Back cover */}
              <div
                className="absolute inset-0 rounded-l-[3px] bg-gradient-to-br from-smog-700 to-[#49707b]"
                style={{ transform: "rotateY(180deg) translateZ(calc(var(--t) / 2))" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
