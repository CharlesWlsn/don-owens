import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinalCta } from "@/components/home/FinalCta";
import { Atmosphere } from "@/components/motion/Atmosphere";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { TextLink } from "@/components/ui/Button";
import { PageHeader, SectionLabel } from "@/components/ui/PageHeader";
import { ReviewsMotion } from "./ReviewsMotion";
import { ArrowUpRight } from "@/components/ui/Icons";
import { book, praise, professional, reviewDate } from "@/content/site";

export const metadata: Metadata = {
  title: "Reviews",
  description: `What readers are saying about ${book.title}: ${book.subtitle}.`,
  alternates: { canonical: "/reviews" },
};

function Stars(props: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span role="img" aria-label="5 out of 5 stars" className="flex gap-0.5 text-sky-500" {...props}>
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

      {/* Scroll choreography for the three review sections (see ReviewsMotion). */}
      <ReviewsMotion>
      {/* Professional reviews */}
      <section data-theme="light" className="relative isolate overflow-hidden bg-sky-100 py-24 text-ocean-900 md:py-32">
        <Atmosphere kind="clouds" tone="pale" className="-z-10" />
        <div className="container-x">
          <SectionLabel>Professional reviews</SectionLabel>
          <SplitHeading className="mt-8 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.015em]">
            From reviewers and the press.
          </SplitHeading>

          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            {/* Readers' Favorite: the independent, rated review */}
            <figure
              data-rv-feature
              className="flex flex-col rounded-[2rem] bg-white p-8 shadow-[0_40px_80px_-50px_rgba(14,58,92,0.6)] ring-1 ring-ocean-900/8 md:p-12 lg:col-span-8"
            >
              <div data-rv-reveal className="flex flex-wrap items-center justify-between gap-4">
                <Image
                  src={professional.review.logo.src}
                  width={professional.review.logo.width}
                  height={professional.review.logo.height}
                  alt={professional.review.outlet}
                  sizes="240px"
                  className="h-9 w-auto md:h-10"
                />
                <span className="flex items-center gap-3 rounded-full bg-sky-100 px-4 py-2 text-sm">
                  <Stars data-rv-stars />
                  <span className="font-medium">Five-star review</span>
                </span>
              </div>
              <span data-rv-reveal aria-hidden="true" className="display mt-10 block text-[5rem] leading-[0.5] text-sky-500/40">
                &ldquo;
              </span>
              <blockquote data-rv-words className="mt-2 text-[clamp(1.45rem,2.6vw,2.2rem)] font-light leading-[1.25] tracking-[-0.01em] text-balance">
                {professional.review.pull}
              </blockquote>
              <p data-rv-reveal className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-ocean-900/80">
                {professional.review.excerpt.join(" ")}
              </p>
              <figcaption data-rv-reveal className="mt-auto flex flex-wrap items-end justify-between gap-6 pt-10 text-sm">
                <span>
                  <span className="block font-medium">
                    {professional.review.reviewer} for {professional.review.outlet}
                  </span>
                  <span className="block text-ocean-900/80">
                    Reviewed <time dateTime={professional.review.date}>{reviewDate(professional.review.date)}</time>
                  </span>
                </span>
                <TextLink href={professional.review.href} className="text-ocean-900">
                  Read the full review
                </TextLink>
              </figcaption>
            </figure>

            {/* Press features: headline only, labeled for what they are */}
            <div className="flex flex-col gap-5 lg:col-span-4">
              {professional.press.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-rv-press
                  className="group relative flex flex-1 flex-col overflow-hidden rounded-[2rem] bg-ocean-900 p-8 text-white shadow-[0_40px_80px_-50px_rgba(14,58,92,0.8)] md:p-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[url(/textures/sky.webp)] bg-cover bg-center opacity-20 mix-blend-screen transition-[scale] duration-700 ease-out-expo group-hover:scale-105"
                  />
                  <span className="relative eyebrow text-sky-300">Press feature</span>
                  {/* The wordmark is dark navy, so it sits on a white plate to read on the navy card. */}
                  <span className="relative mt-6 inline-flex self-start rounded-xl bg-white px-4 py-3 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)]">
                    <Image src={p.logo.src} width={p.logo.width} height={p.logo.height} alt={p.outlet} sizes="200px" className="h-6 w-auto" />
                  </span>
                  <span className="relative mt-4 block text-[clamp(1.35rem,2vw,1.7rem)] font-light leading-snug">
                    {p.headline}
                  </span>
                  <span className="relative mt-auto flex items-end justify-between gap-4 pt-10 text-sm">
                    <span className="text-white/75">
                      <span className="block">{p.kind}</span>
                      <time dateTime={p.date}>{reviewDate(p.date)}</time>
                    </span>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25 transition-colors group-hover:bg-white group-hover:text-ocean-900">
                      <ArrowUpRight className="size-5" />
                      <span className="sr-only">Read the article on {p.outlet} (opens in a new tab)</span>
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured review */}
      <section data-theme="light" className="bg-cloud-50 py-24 text-ocean-900 md:py-32">
        <div className="container-x">
          <SectionLabel>Featured review</SectionLabel>
          <figure className="mt-10 max-w-5xl">
            <span data-rv-drift aria-hidden="true" className="display block text-[6rem] leading-[0.6] text-sky-500/40">
              &ldquo;
            </span>
            <p data-rv-words className="mt-2 text-[clamp(1.6rem,3.2vw,2.8rem)] font-light leading-[1.2] tracking-[-0.01em] text-balance">
              {featured.quote}
            </p>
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
          <ul data-rv-grid className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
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
          </ul>
        </div>
      </section>
      </ReviewsMotion>

      <FinalCta />
    </>
  );
}
