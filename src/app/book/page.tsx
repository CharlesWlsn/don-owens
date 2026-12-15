import type { Metadata } from "next";
import { FreeChapter } from "@/components/home/FreeChapter";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Accordion } from "@/components/ui/Accordion";
import { Book3D } from "@/components/ui/Book3D";
import { Button } from "@/components/ui/Button";
import { PageHeader, SectionLabel } from "@/components/ui/PageHeader";
import { book, praise } from "@/content/site";

export const metadata: Metadata = {
  title: "The Book",
  description: `${book.title}: ${book.subtitle}. Synopsis, table of contents, and where to buy.`,
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <JsonLd />
      <PageHeader
        eyebrow="The book"
        title={book.title}
        lead={book.subtitle}
        aside={
          <div className="flex justify-center py-6 md:justify-end md:pr-10">
            <Book3D width="min(56vw, 280px)" interactive priority />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          {book.amazon.formats.map((f, i) => (
            <Button key={f.label} href={f.href} variant={i === 0 ? "primary" : "outline-dark"} size="lg">
              {f.label} on Amazon
            </Button>
          ))}
        </div>
      </PageHeader>

      {/* Synopsis */}
      <section data-theme="light" className="bg-cloud-50 py-24 text-ocean-900 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <SectionLabel>Synopsis</SectionLabel>
              <p className="display mt-8 text-[1.5rem] font-light leading-[1.2] text-ocean-900 md:text-[1.7rem]">
                {book.hook}
              </p>
            </div>
          </div>
          <div className="space-y-7 md:col-span-7 md:col-start-6">
            {book.synopsis.map((p, i) => (
              <Reveal key={i}>
                <p
                  className={
                    i === 0
                      ? "text-[1.35rem] font-light leading-[1.5] text-ocean-900 md:text-[1.6rem]"
                      : "text-[1.08rem] leading-relaxed text-ocean-900/75"
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Audience */}
      <section data-theme="light" className="bg-sky-100 py-24 text-ocean-900 md:py-32">
        <div className="container-x">
          <SectionLabel>Who it&apos;s for</SectionLabel>
          <SplitHeading className="mt-8 max-w-3xl text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.015em] text-balance">
            For anyone who cares about the planet and is tired of feeling powerless.
          </SplitHeading>
          <Reveal stagger={0.12} className="mt-14 grid gap-5 md:grid-cols-3">
            {book.audience.map((a, i) => (
              <article key={a.title} className="rounded-[1.75rem] bg-white p-8 ring-1 ring-ocean-900/8 md:p-10">
                <span className="display text-sm text-sky-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 text-[1.45rem] font-medium tracking-[-0.01em]">{a.title}</h3>
                <p className="mt-4 leading-relaxed text-ocean-900/70">{a.body}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Contents */}
      <section id="contents" data-theme="light" className="scroll-mt-24 bg-cloud-50 py-24 text-ocean-900 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel>Inside</SectionLabel>
            <SplitHeading className="mt-8 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.015em]">
              Table of contents
            </SplitHeading>
            <p className="mt-6 max-w-sm leading-relaxed text-ocean-900/70">
              Seven chapters that move from diagnosis to action.
            </p>
          </div>
          <div className="md:col-span-8">
            <Accordion items={book.chapters} />
          </div>
        </div>
      </section>

      {/* Details + buy */}
      <section data-theme="dark" className="relative isolate overflow-hidden bg-ocean-900 py-24 text-white md:py-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url(/textures/sky.webp)] bg-cover bg-center opacity-15 mix-blend-screen" />
        <div className="container-x grid items-end gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <SectionLabel tone="dark">Get your copy</SectionLabel>
            <SplitHeading className="display mt-8 text-[clamp(2.2rem,5vw,4.4rem)] font-light">
              Available now
            </SplitHeading>
            <div className="mt-10 flex flex-wrap gap-3">
              {book.amazon.formats.map((f, i) => (
                <Button key={f.label} href={f.href} variant={i === 0 ? "primary" : "outline-dark"} size="lg">
                  {f.label} on Amazon
                </Button>
              ))}
            </div>
          </div>
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-3 md:col-span-6">
            {book.details.map((d) => (
              <div key={d.label} className="bg-ocean-900/80 p-6 backdrop-blur">
                <dt className="eyebrow text-sky-300">{d.label}</dt>
                <dd className="mt-3 text-[1.02rem] text-white/90">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Praise */}
      <section data-theme="light" className="bg-sky-100 py-24 text-ocean-900 md:py-32">
        <div className="container-x">
          <SectionLabel>What readers say</SectionLabel>
          <Reveal stagger={0.08} className="mt-12 columns-1 gap-5 md:columns-2 lg:columns-3 [&>*]:mb-5">
            {[praise.featured, ...praise.quotes].map((q) => (
              <figure key={q.quote} className="break-inside-avoid rounded-3xl bg-white p-8 ring-1 ring-ocean-900/8">
                <blockquote className="text-[1.08rem] leading-relaxed">&ldquo;{q.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 text-sm text-ocean-900/70">
                  {"href" in q ? (
                    <a
                      href={q.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-ocean-900 underline decoration-ocean-900/30 underline-offset-4 transition-colors hover:decoration-ocean-900"
                    >
                      {q.name}
                    </a>
                  ) : (
                    <span className="font-medium text-ocean-900">{q.name}</span>
                  )}
                  {"role" in q && <> · {q.role}</>}
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      <FreeChapter index={null} />
    </>
  );
}
