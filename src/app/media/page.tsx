import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";
import { PageHeader, SectionLabel } from "@/components/ui/PageHeader";
import { VideoGallery } from "@/components/ui/VideoGallery";
import { media, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Media & Press Kit",
  description: `Press kit for ${site.author}: talking points, interview questions, appearances, and media contact.`,
  alternates: { canonical: "/media" },
};

export default function MediaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Media & press"
        title="Press kit"
        lead="Everything you need to feature Don Owens and Burn Fuel Better: talking points, interview questions, and a direct line to our media contact."
      >
        <Button href={`mailto:${site.email.media}`} size="lg">
          Email media contact
        </Button>
      </PageHeader>

      {/* Topics + questions */}
      <section data-theme="light" className="bg-cloud-50 py-24 text-ocean-900 md:py-32">
        <div className="container-x grid gap-16 md:grid-cols-2">
          <div>
            <SectionLabel>Talking points</SectionLabel>
            <Reveal stagger={0.07} as="ol" className="mt-10 border-t border-ocean-900/10">
              {media.topics.map((t, i) => (
                <li key={t} className="flex gap-6 border-b border-ocean-900/10 py-5">
                  <span className="display pt-1 text-xs text-sky-600">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[1.08rem] leading-snug">{t}</span>
                </li>
              ))}
            </Reveal>
          </div>
          <div>
            <SectionLabel>Sample interview questions</SectionLabel>
            <Reveal stagger={0.07} as="ul" className="mt-10 space-y-3">
              {media.questions.map((q) => (
                <li key={q} className="rounded-2xl bg-sky-100 px-6 py-5 text-[1.02rem] leading-snug">
                  {q}
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Appearances */}
      <section data-theme="light" className="bg-sky-100 py-24 text-ocean-900 md:py-32">
        <div className="container-x">
          <SectionLabel>As featured</SectionLabel>
          <SplitHeading className="mt-8 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.015em]">
            Interviews & appearances
          </SplitHeading>
          <VideoGallery videos={media.videos} />
          {media.appearances.length ? (
            <ul className="mt-12 border-t border-ocean-900/10">
              {media.appearances.map((a) => (
                <li key={a.href} className="border-b border-ocean-900/10">
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-6 py-6"
                  >
                    <span>
                      <span className="eyebrow text-sky-600">{a.outlet}</span>
                      <span className="mt-2 block text-xl font-light">{a.title}</span>
                    </span>
                    <span className="flex items-center gap-4 text-sm text-ocean-900/70">
                      {a.date}
                      <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : media.videos.length ? null : (
            <Reveal className="mt-12 rounded-[1.75rem] bg-white/70 p-10 text-center ring-1 ring-ocean-900/8">
              <p className="text-lg font-light">Podcast episodes, interviews, and features will appear here.</p>
              <p className="mt-2 text-sm text-ocean-900/70">
                Want to be first?{" "}
                <a href={`mailto:${site.email.media}`} className="underline underline-offset-4 hover:text-sky-600">
                  {site.email.media}
                </a>
              </p>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
