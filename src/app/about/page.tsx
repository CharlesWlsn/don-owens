import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { AuthorPortrait } from "@/components/ui/AuthorPortrait";
import { PageHeader, SectionLabel } from "@/components/ui/PageHeader";
import { Timeline } from "@/components/ui/Timeline";
import { author, book } from "@/content/site";

export const metadata: Metadata = {
  title: `About ${author.formalName}`,
  description: `${author.formalName}: ${author.credential}. Author of ${book.title}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the author"
        title={author.formalName}
        lead={author.credential}
        drift
        aside={
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] md:ml-auto md:mr-0">
            <AuthorPortrait className="aspect-[4/5] w-full" priority />
          </div>
        }
      />

      {/* Bio */}
      <section data-theme="light" className="bg-cloud-50 py-24 text-ocean-900 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <SectionLabel>Biography</SectionLabel>
              <ul className="mt-10 space-y-6 border-t border-ocean-900/10 pt-8">
                {author.highlights.map((h) => (
                  <li key={h.value}>
                    <p className="display text-sm text-ocean-900">{h.value}</p>
                    <p className="mt-1 text-sm text-ocean-900/70">{h.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-7 md:col-span-7 md:col-start-6">
            {author.bioLong.map((p, i) => (
              <Reveal key={i}>
                <p
                  className={
                    // Justified; hyphenation keeps narrow (mobile) lines from opening wide gaps.
                    `text-justify hyphens-auto ${
                      i === 0
                        ? "text-[1.35rem] font-light leading-[1.5] md:text-[1.6rem]"
                        : "text-[1.08rem] leading-relaxed text-ocean-900/75"
                    }`
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline (entries slide in from the right, so clip the x-overflow) */}
      <section data-theme="light" className="overflow-x-clip bg-sky-100 py-24 text-ocean-900 md:py-36">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel>The path</SectionLabel>
            <SplitHeading className="mt-8 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.015em] text-balance">
              Engineering, invention, law, and now the page.
            </SplitHeading>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Timeline items={author.timeline} />
          </div>
        </div>
      </section>
    </>
  );
}
