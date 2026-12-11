import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { ArrowUpRight, Download } from "@/components/ui/Icons";
import { PageHeader, SectionLabel } from "@/components/ui/PageHeader";
import { author, media, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Media & Press Kit",
  description: `Press kit for ${site.author}: bios, book cover, interview topics, and media contact.`,
  alternates: { canonical: "/media" },
};

const bios = [
  { label: "Short bio", words: "~30 words", text: media.bios.short },
  { label: "Medium bio", words: "~60 words", text: media.bios.medium },
  { label: "Long bio", words: "~200 words", text: author.bioLong.join("\n\n") },
];

export default function MediaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Media & press"
        title="Press kit"
        lead="Everything you need to feature Don Owens and Burn Fuel Better: bios, images, topics, and a direct line to our media contact."
      >
        <Button href={`mailto:${site.email.media}`} size="lg">
          Email media contact
        </Button>
      </PageHeader>

      {/* Bios */}
      <section data-theme="light" className="bg-cloud-50 py-24 text-ocean-900 md:py-32">
        <div className="container-x">
          <SectionLabel>Bios</SectionLabel>
          <SplitHeading className="mt-8 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.015em]">
            Ready to copy and paste.
          </SplitHeading>
          <Reveal stagger={0.1} className="mt-12 grid gap-5 lg:grid-cols-3">
            {bios.map((b) => (
              <article key={b.label} className="flex flex-col rounded-[1.75rem] bg-white p-8 ring-1 ring-ocean-900/8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-medium">{b.label}</h3>
                    <p className="text-xs text-ocean-900/70">{b.words}</p>
                  </div>
                  <CopyButton text={b.text} className="text-ocean-900 ring-ocean-900/15 hover:bg-sky-100" />
                </div>
                <p className="mt-6 whitespace-pre-line text-[0.98rem] leading-relaxed text-ocean-900/75">{b.text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Downloads */}
      <section data-theme="light" className="bg-sky-100 py-24 text-ocean-900 md:py-32">
        <div className="container-x">
          <SectionLabel>Assets</SectionLabel>
          <SplitHeading className="mt-8 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.015em]">
            Images & downloads
          </SplitHeading>
          <Reveal stagger={0.1} as="ul" className="mt-12 grid gap-4 md:grid-cols-3">
            {media.downloads.map((d) => (
              <li key={d.label}>
                {d.file ? (
                  <a
                    href={d.file}
                    download
                    className="group flex items-center justify-between rounded-3xl bg-white p-7 ring-1 ring-ocean-900/8 transition-[box-shadow] hover:shadow-[0_20px_50px_-25px_rgba(14,58,92,0.5)]"
                  >
                    <span>
                      <span className="block text-lg font-medium">{d.label}</span>
                      <span className="mt-1 block text-xs text-ocean-900/70">{d.meta}</span>
                    </span>
                    <span className="flex size-11 items-center justify-center rounded-full bg-ocean-900 text-white transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5">
                      <Download className="size-5" />
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center justify-between rounded-3xl bg-white/60 p-7 ring-1 ring-dashed ring-ocean-900/15">
                    <span>
                      <span className="block text-lg font-medium text-ocean-900/70">{d.label}</span>
                      <span className="mt-1 block text-xs text-ocean-900/70">{d.meta}</span>
                    </span>
                    <span className="flex size-11 items-center justify-center rounded-full ring-1 ring-ocean-900/15 text-ocean-900/40">
                      <Download className="size-5" />
                    </span>
                  </div>
                )}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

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
          ) : (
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
