import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Book3D } from "@/components/ui/Book3D";
import { SubscribeForm } from "@/components/ui/SubscribeForm";
import { freeChapter } from "@/content/site";

export function FreeChapter({ index = "06" }: { index?: string | null }) {
  return (
    <section
      id="free-chapter"
      data-theme="dark"
      aria-labelledby="free-chapter-title"
      className="grain relative isolate scroll-mt-24 overflow-hidden bg-ocean-900 py-24 text-white md:py-36"
    >
      <div
        aria-hidden="true"
        className="absolute -left-40 top-1/2 -z-10 size-[50rem] -translate-y-1/2 rounded-full bg-sky-500/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 -z-10 size-[30rem] rounded-full bg-leaf-500/10 blur-[120px]"
      />

      <div className="container-x grid items-center gap-16 md:grid-cols-12 md:gap-10">
        <div className="flex justify-center md:col-span-5">
          <div className="relative">
            <Book3D width="min(56vw, 240px)" rotate={-22} interactive={false} />
            <span className="absolute -right-8 bottom-16 rotate-6 rounded-full bg-leaf-500 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-xl md:-right-10">
              Chapter One · Free
            </span>
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="flex items-center gap-4">
            {index && <span className="eyebrow text-sky-300">{index}</span>}
            <span className="h-px w-10 bg-sky-300/40" />
            <span className="eyebrow text-sky-200">{freeChapter.eyebrow}</span>
          </div>
          <SplitHeading
            id="free-chapter-title"
            className="mt-8 text-[clamp(2.3rem,4.6vw,4.2rem)] font-light leading-[1.04] tracking-[-0.015em] text-balance"
          >
            {freeChapter.title}
          </SplitHeading>
          <Reveal>
            <p className="mt-6 max-w-lg text-[1.05rem] leading-relaxed text-white/75">{freeChapter.body}</p>
          </Reveal>
          <Reveal className="mt-10 max-w-lg">
            <SubscribeForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
