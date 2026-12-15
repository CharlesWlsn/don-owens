import Link from "next/link";
import { Atmosphere } from "@/components/motion/Atmosphere";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { TextLink } from "@/components/ui/Button";
import { getReview, praise, type Review } from "@/content/site";

/** `copy`: a visual repeat for the loop, hidden from screen readers and keyboard focus. */
function QuoteCard({ review, copy = false }: { review: Review; copy?: boolean }) {
  return (
    <Link
      href={`/reviews/${review.slug}`}
      aria-hidden={copy || undefined}
      inert={copy}
      className="group flex w-[22rem] shrink-0 flex-col justify-between rounded-3xl bg-white p-7 ring-1 ring-ocean-900/8 transition-[box-shadow] duration-500 hover:shadow-[0_20px_50px_-25px_rgba(14,58,92,0.5)] md:w-[26rem]"
    >
      <span className="block text-[1.05rem] leading-relaxed text-ocean-900 underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-ocean-900/40">
        &ldquo;{review.title}&rdquo;
      </span>
      <span className="mt-6 flex items-center gap-3 text-sm">
        <span role="img" aria-label="5 out of 5 stars" className="flex gap-0.5 text-sky-500">
          {"★★★★★"}
        </span>
        <span className="text-ocean-900/70">{review.name}</span>
      </span>
    </Link>
  );
}

// Both rows loop every carousel review; the second starts halfway through so the rows never line up.
// Screen readers and keyboards get each review once, from the first pass of the top row.
const rowA = praise.carousel.map((slug) => getReview(slug)!);
const half = Math.floor(rowA.length / 2);
const rowB = [...rowA.slice(half), ...rowA.slice(0, half)];

export function Praise() {
  return (
    <section
      id="praise"
      data-theme="light"
      aria-labelledby="praise-title"
      className="relative isolate overflow-hidden bg-sky-100 pb-28 pt-24 text-ocean-900 md:pb-36 md:pt-32"
    >
      <Atmosphere kind="clouds" tone="pale" reverse className="-z-10" />
      <div className="container-x">
        <div className="flex items-center gap-4">
          <span className="eyebrow text-ocean-700">05</span>
          <span className="h-px w-10 bg-sky-600/40" />
          <h2 id="praise-title" className="eyebrow text-ocean-700">
            Praise
          </h2>
        </div>
        <figure className="mt-10 max-w-5xl md:mt-14">
          <span aria-hidden="true" className="display block text-[6rem] leading-[0.6] text-sky-500/40">
            &ldquo;
          </span>
          <SplitHeading
            as="p"
            by="words"
            className="mt-2 text-[clamp(1.7rem,3.6vw,3.2rem)] font-light leading-[1.18] tracking-[-0.01em] text-balance"
          >
            {praise.featured.quote}
          </SplitHeading>
          <Reveal>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="h-px w-10 bg-ocean-900/30" />
              <span className="text-sm">
                <a
                  href={praise.featured.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline decoration-ocean-900/30 underline-offset-4 transition-colors hover:decoration-ocean-900"
                >
                  {praise.featured.name}
                </a>
                <span className="text-ocean-900/80"> · {praise.featured.role}</span>
              </span>
            </figcaption>
            <TextLink href={`/reviews/${praise.featured.slug}`} className="mt-6 text-sm text-ocean-900">
              Read the full review
            </TextLink>
          </Reveal>
        </figure>
      </div>

      <div className="mt-20 flex flex-col gap-5 md:mt-24">
        {/* Each row repeats its list once so one loop copy is wider than any screen. */}
        <Marquee duration={70}>
          {rowA.map((r) => (
            <QuoteCard key={r.slug} review={r} />
          ))}
          {rowA.map((r) => (
            <QuoteCard key={`${r.slug}-b`} review={r} copy />
          ))}
        </Marquee>
        <Marquee duration={80} reverse>
          {rowB.map((r) => (
            <QuoteCard key={r.slug} review={r} copy />
          ))}
          {rowB.map((r) => (
            <QuoteCard key={`${r.slug}-b`} review={r} copy />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
