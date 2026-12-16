import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/home/FinalCta";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { book, getReview, praise, reviewDate } from "@/content/site";

// Every review page is fully static, so an unknown slug renders not-found
// before anything streams and returns a real 404 (not a 200 shell).
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return praise.reviews.map((r) => ({ slug: r.slug }));
}

/** First sentences of the review, cut at a word boundary, for meta descriptions. */
function excerpt(text: string, max = 155) {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max)).replace(/[,.;:]$/, "")}…`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const review = getReview((await params).slug);
  if (!review) return {};
  return {
    title: `"${review.title}" by ${review.name}`,
    description: excerpt(review.body.join(" ")),
    alternates: { canonical: `/reviews/${review.slug}` },
  };
}

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const review = getReview((await params).slug);
  if (!review) notFound();

  const all = praise.reviews;
  const i = all.indexOf(review);
  const prev = all[(i - 1 + all.length) % all.length];
  const next = all[(i + 1) % all.length];
  const date = reviewDate(review.date);

  return (
    <>
      <PageHeader eyebrow="Reader review" title={review.title} lead={`A review of ${book.title} by ${review.name}.`}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-steel-300">
          <span role="img" aria-label="5 out of 5 stars" className="flex gap-0.5 text-[1.1rem] text-sky-300">
            {"★★★★★"}
          </span>
          <span>
            {review.verified && "Verified purchase · "}
            {review.format} · <time dateTime={review.date}>{date}</time>
          </span>
        </div>
      </PageHeader>

      {/* Full review */}
      <section data-theme="light" className="bg-cloud-50 py-24 text-ocean-900 md:py-32">
        <article className="container-x">
          <div className="mx-auto max-w-5xl">
            <span aria-hidden="true" className="display block text-[6rem] leading-[0.6] text-sky-500/40">
              &ldquo;
            </span>
            <Reveal className="mt-4 space-y-6">
              {review.body.map((p, n) => (
                <p key={n} className="text-[1.15rem] leading-[1.75] text-ocean-900/85 md:text-[1.25rem]">
                  {p}
                </p>
              ))}
            </Reveal>
            <Reveal>
              <p className="mt-10 flex items-center gap-4 text-sm">
                <span className="h-px w-10 bg-ocean-900/30" />
                <span>
                  <span className="font-medium">{review.name}</span>
                  <span className="text-ocean-900/80">
                    {" "}
                    · Reviewed <time dateTime={review.date}>{date}</time>
                  </span>
                </span>
              </p>
            </Reveal>
          </div>
        </article>
      </section>

      {/* More reviews */}
      <nav aria-label="More reviews" data-theme="light" className="bg-sky-100 py-16 text-ocean-900 md:py-20">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              { r: prev, label: "Previous review", Icon: ChevronLeft, align: "" },
              { r: next, label: "Next review", Icon: ChevronRight, align: "md:flex-row-reverse md:text-right" },
            ].map(({ r, label, Icon, align }) => (
              <Link
                key={label}
                href={`/reviews/${r.slug}`}
                className={`group flex min-w-0 items-center gap-5 rounded-3xl bg-white p-6 ring-1 ring-ocean-900/8 transition-[box-shadow] duration-500 hover:shadow-[0_20px_50px_-25px_rgba(14,58,92,0.5)] md:p-8 ${align}`}
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full ring-1 ring-ocean-900/15 transition-colors group-hover:bg-ocean-900 group-hover:text-white">
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="eyebrow block text-ocean-700">{label}</span>
                  <span className="mt-2 block truncate text-lg font-light">&ldquo;{r.title}&rdquo;</span>
                  <span className="mt-1 block text-sm text-ocean-900/80">{r.name}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <TextLink href="/reviews" className="text-ocean-900">
              All reviews
            </TextLink>
          </div>
        </div>
      </nav>

      <FinalCta />
    </>
  );
}
