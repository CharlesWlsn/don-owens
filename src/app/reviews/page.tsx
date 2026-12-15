import type { Metadata } from "next";
import { FinalCta } from "@/components/home/FinalCta";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { PageHeader, SectionLabel } from "@/components/ui/PageHeader";
import { book, praise } from "@/content/site";

export const metadata: Metadata = {
  title: "Reviews",
  description: `What readers are saying about ${book.title}: ${book.subtitle}.`,
  alternates: { canonical: "/reviews" },
};

function Stars() {
  return (
    <span role="img" aria-label="5 out of 5 stars" className="flex gap-0.5 text-sky-500">
      {"★★★★★"}
    </span>
  );
}

export default function ReviewsPage() {
  const { featured, quotes } = praise;
  return (
    <>
      <PageHeader
        eyebrow="Reviews"
        title="What readers are saying"
        lead={`Reader reviews of ${book.title}: ${book.subtitle}.`}
      />

      {/* Featured review */}
      <section data-theme="light" className="bg-cloud-50 py-24 text-ocean-900 md:py-32">
        <div className="container-x">
          <SectionLabel>Featured review</SectionLabel>
          <figure className="mt-10 max-w-5xl">
            <span aria-hidden="true" className="display block text-[6rem] leading-[0.6] text-sky-500/40">
              &ldquo;
            </span>
            <SplitHeading
              as="p"
              by="words"
              className="mt-2 text-[clamp(1.6rem,3.2vw,2.8rem)] font-light leading-[1.2] tracking-[-0.01em] text-balance"
            >
              {featured.quote}
            </SplitHeading>
            <Reveal>
              <figcaption className="mt-8 flex items-center gap-4 text-sm">
                <span className="h-px w-10 bg-ocean-900/30" />
                <span>
                  <a
                    href={featured.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline decoration-ocean-900/30 underline-offset-4 transition-colors hover:decoration-ocean-900"
                  >
                    {featured.name}
                  </a>
                  <span className="text-ocean-900/80"> · {featured.role}</span>
                </span>
              </figcaption>
            </Reveal>
          </figure>
        </div>
      </section>

      {/* Reader reviews */}
      <section data-theme="light" className="bg-sky-100 py-24 text-ocean-900 md:py-32">
        <div className="container-x">
          <SectionLabel>From readers</SectionLabel>
          <SplitHeading className="mt-8 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.015em]">
            Five stars, in their words.
          </SplitHeading>
          <Reveal stagger={0.08} as="ul" className="mt-12 grid gap-5 md:grid-cols-2">
            {quotes.map((q) => (
              <li key={q.quote}>
                <figure className="flex h-full flex-col justify-between rounded-[1.75rem] bg-white p-8 ring-1 ring-ocean-900/8 md:p-10">
                  <blockquote className="text-[clamp(1.2rem,2vw,1.5rem)] font-light leading-snug">
                    &ldquo;{q.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3 text-sm">
                    <Stars />
                    <span className="text-ocean-900/80">{q.name}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
