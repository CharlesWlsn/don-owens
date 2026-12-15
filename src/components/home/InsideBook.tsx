"use client";

import { useRef } from "react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Button, TextLink } from "@/components/ui/Button";
import { book, takeaways } from "@/content/site";
import { gsap, MQ} from "@/lib/gsap";
import { useDeferredGSAP } from "@/lib/schedule";

export function InsideBook() {
  const ref = useRef<HTMLElement>(null);

  useDeferredGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      // Desktop: vertical scroll drives a horizontal track.
      mm.add(MQ.desktop, () => {
        const viewport = q("[data-track-viewport]")[0] as HTMLElement;
        const track = q("[data-track]")[0] as HTMLElement;
        viewport.dataset.animated = "true";
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: q("[data-track-pin]")[0],
            start: "center center",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        tl.to(track, { x: () => -distance(), ease: "none" }, 0).fromTo(
          q("[data-track-progress]"),
          { scaleX: 0 },
          { scaleX: 1, ease: "none" },
          0
        );

        gsap.from(q("[data-card]"), {
          y: 60,
          autoAlpha: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: track, start: "top 85%", once: true },
        });

        return () => {
          delete viewport.dataset.animated;
        };
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id="inside"
      data-theme="light"
      aria-labelledby="inside-title"
      className="relative overflow-hidden bg-cloud-50 pb-24 pt-28 text-ocean-900 md:pb-32 md:pt-36"
    >
      <div className="container-x grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-ocean-700">03</span>
            <span className="h-px w-10 bg-sky-600/40" />
            <span className="eyebrow text-ocean-700">Inside the book</span>
          </div>
          <SplitHeading
            id="inside-title"
            className="mt-8 text-[clamp(2.2rem,4.6vw,4.2rem)] font-light leading-[1.05] tracking-[-0.015em] text-balance"
          >
            Six ideas that turn climate dread into a working plan.
          </SplitHeading>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <p className="text-[1.05rem] leading-relaxed text-ocean-900/75">
            Written for people who want the truth without the doom. No jargon walls, no guilt trips,
            just clear engineering and a realistic path forward.
          </p>
          <TextLink href="/book#contents" className="mt-6 text-ocean-900">
            See the full table of contents
          </TextLink>
        </div>
      </div>

      <div data-track-pin className="mt-16 md:mt-20">
        <div
          data-track-viewport
          className="overflow-x-auto overscroll-x-contain [scrollbar-width:none] snap-x snap-mandatory data-[animated=true]:snap-none data-[animated=true]:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          <ol
            data-track
            className="flex w-max gap-5 pl-[clamp(1.25rem,4vw,3rem)] pr-[clamp(1.25rem,4vw,3rem)] md:gap-6 xl:pl-[max(3rem,calc((100vw-88rem)/2+3rem))]"
          >
            {takeaways.map((t) => (
              <li
                key={t.n}
                data-card
                className="group relative flex h-[26rem] w-[min(82vw,24rem)] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.75rem] bg-white p-8 ring-1 ring-ocean-900/8 shadow-[0_30px_60px_-40px_rgba(14,58,92,0.45)] transition-[translate] duration-700 ease-out-expo hover:-translate-y-2 md:h-[28rem] md:p-10"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-24 -top-24 size-64 rounded-full bg-sky-200/50 blur-2xl transition-transform duration-700 ease-out-expo group-hover:scale-125"
                />
                <span
                  aria-hidden="true"
                  className="display relative text-[5.5rem] font-extralight text-transparent [-webkit-text-stroke:1px_rgba(14,58,92,0.3)]"
                >
                  {t.n}
                </span>
                <div className="relative">
                  <h3 className="text-[1.45rem] font-medium leading-tight tracking-[-0.01em] text-balance">
                    {t.title}
                  </h3>
                  <p className="mt-4 text-[0.98rem] leading-relaxed text-ocean-900/70">{t.body}</p>
                </div>
              </li>
            ))}
            <li
              data-card
              className="relative flex h-[26rem] w-[min(82vw,24rem)] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.75rem] bg-ocean-900 p-8 text-white md:h-[28rem] md:p-10"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[url(/textures/sky.webp)] bg-cover bg-center opacity-25 mix-blend-screen"
              />
              <p className="eyebrow relative text-sky-300">Ready?</p>
              <div className="relative">
                <p className="display text-[2rem] font-light leading-[1.05]">Read the whole plan.</p>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-white/75">
                  {book.amazon.formats.map((f) => f.label).join(" and ")} available now on Amazon.
                </p>
                <Button href={book.amazon.primary} className="mt-7">
                  Buy on Amazon
                </Button>
              </div>
            </li>
          </ol>
        </div>

        <div className="container-x mt-10 hidden md:block">
          <div className="h-px w-full bg-ocean-900/10">
            <div data-track-progress className="h-px origin-left bg-ocean-900" />
          </div>
        </div>
      </div>
    </section>
  );
}
