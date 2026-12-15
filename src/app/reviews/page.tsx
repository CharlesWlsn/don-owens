import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/home/FinalCta";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { TextLink } from "@/components/ui/Button";
import { PageHeader, SectionLabel } from "@/components/ui/PageHeader";
import { book, praise, reviewDate } from "@/content/site";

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
  const { featured } = praise;
  const others = praise.reviews.filter((r) => r.slug !== featured.slug);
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
              <TextLink href={`/reviews/${featured.slug}`} className="mt-6 text-sm text-ocean-900">
                Read the full review
              </TextLink>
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
          <Reveal stagger={0.08} as="ul" className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {others.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/reviews/${r.slug}`}
                  className="group flex h-full flex-col rounded-[1.5rem] bg-white p-7 ring-1 ring-ocean-900/8 transition-[box-shadow] duration-500 hover:shadow-[0_24px_60px_-30px_rgba(14,58,92,0.55)]"
                >
                  <Stars />
                  <span className="mt-4 block text-[1.2rem] font-light leading-snug">&ldquo;{r.title}&rdquo;</span>
                  {/* Compact preview: the review runs on and fades to white; the full text is on its page. */}
                  <span className="relative mt-3 block h-[7.5rem] overflow-hidden text-[0.95rem] leading-relaxed text-ocean-900/80">
                    {r.body.join(" ")}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/80 to-transparent"
                    />
                  </span>
                  <span className="mt-auto flex items-end justify-between gap-4 pt-6 text-sm">
                    <span>
                      <span className="block font-medium">{r.name}</span>
                      <span className="block text-ocean-900/80">{reviewDate(r.date)}</span>
                    </span>
                    <span className="inline-flex items-center gap-2 font-medium underline decoration-ocean-900/30 underline-offset-4 transition-colors group-hover:decoration-ocean-900">
                      Read review
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
