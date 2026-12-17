"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { useLenis } from "@/components/motion/SmoothScroll";
import { gsap, MQ } from "@/lib/gsap";
import { specularColors } from "./Button";
import { ChevronLeft, ChevronRight, Close, Play } from "./Icons";
import SpecularButton from "./SpecularButton";

type Video = { id: string; title: string; channel: string };

const thumb = (id: string, size: "hqdefault" | "maxresdefault") => `https://i.ytimg.com/vi/${id}/${size}.jpg`;

/**
 * Grid of YouTube thumbnails. A play button opens the video in a modal
 * (native <dialog>: focus trap, Esc, and top layer for free) with prev/next.
 * The player iframe only exists while the modal is open, so the page loads no
 * YouTube scripts until someone presses play.
 */
export function VideoGallery({ videos }: { videos: readonly Video[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const count = videos.length;
  const open = index !== null;
  const video = open ? videos[index] : null;

  const step = useCallback((delta: number) => {
    setIndex((i) => (i === null ? i : (i + delta + count) % count));
  }, [count]);

  // Open / close the dialog and lock page scroll while it is up.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          panelRef.current,
          { autoAlpha: 0, y: 30, scale: 0.97 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: "expo.out" }
        );
      });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, lenis]);

  // Esc (native) or close(): sync state, restore scroll. The dialog returns focus to the card.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setIndex(null);
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [lenis]);

  // Arrow keys switch videos while the modal is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <>
      <Reveal stagger={0.08} as="ul" className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v, i) => (
          <li key={v.id}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Play video: ${v.title}`}
              className="group relative block aspect-video w-full overflow-hidden rounded-[1.25rem] bg-smog-900 ring-1 ring-ocean-900/10 shadow-[0_24px_50px_-30px_rgba(14,58,92,0.6)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube thumbnail, already sized by YouTube */}
              <img
                src={thumb(v.id, "hqdefault")}
                srcSet={`${thumb(v.id, "hqdefault")} 480w, ${thumb(v.id, "maxresdefault")} 1280w`}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-105"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-smog-950/60 via-transparent to-transparent" />
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cta text-white shadow-[0_10px_40px_-8px_rgba(0,0,0,0.6)] transition-[scale,background-color] duration-500 ease-out-expo group-hover:scale-110 group-hover:bg-cta-hover"
              >
                <Play className="ml-1 size-7" />
              </span>
            </button>
            <p className="mt-4 line-clamp-2 text-[1.02rem] font-medium leading-snug text-ocean-900">{v.title}</p>
            <p className="mt-1 text-sm text-ocean-900/70">{v.channel}</p>
          </li>
        ))}
      </Reveal>

      <dialog
        ref={dialogRef}
        aria-label={video ? `Video: ${video.title}` : "Video player"}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-smog-950/90 backdrop:backdrop-blur-sm"
      >
        {video && (
          <div
            className="flex h-full items-center justify-center px-4 py-16 md:px-20"
            onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
          >
            <div ref={panelRef} className="w-full max-w-6xl">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]">
                <iframe
                  key={video.id}
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
                  title={video.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 size-full"
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-6">
                <div className="min-w-0">
                  <p className="truncate text-[1.05rem] font-medium">{video.title}</p>
                  <p className="mt-1 text-sm text-white/70">
                    {video.channel} · {index! + 1} / {count}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <SpecularButton
                    onClick={() => step(-1)}
                    aria-label="Previous video"
                    size={null}
                    radius={999}
                    {...specularColors["outline-dark"]}
                    className="size-12"
                  >
                    <ChevronLeft className="size-5" />
                  </SpecularButton>
                  <SpecularButton
                    onClick={() => step(1)}
                    aria-label="Next video"
                    size={null}
                    radius={999}
                    {...specularColors["outline-dark"]}
                    className="size-12"
                  >
                    <ChevronRight className="size-5" />
                  </SpecularButton>
                </div>
              </div>
            </div>

            <SpecularButton
              ref={closeRef}
              onClick={() => dialogRef.current?.close()}
              aria-label="Close video"
              size={null}
              radius={999}
              {...specularColors["outline-dark"]}
              className="absolute right-4 top-4 size-12 md:right-8 md:top-8"
            >
              <Close className="size-5" />
            </SpecularButton>
          </div>
        )}
      </dialog>
    </>
  );
}
