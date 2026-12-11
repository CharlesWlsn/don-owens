import type { Metadata } from "next";
import { FreeChapter } from "@/components/home/FreeChapter";
import { Reveal } from "@/components/motion/Reveal";
import { CopyButton } from "@/components/ui/CopyButton";
import { ArrowUpRight, Mail } from "@/components/ui/Icons";
import { PageHeader, SectionLabel } from "@/components/ui/PageHeader";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.author} for media, speaking, and general inquiries.`,
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    title: "Media & press",
    body: "Interviews, reviews, podcasts, and review copies.",
    email: site.email.media,
  },
  {
    title: "Speaking",
    body: "Keynotes, panels, workshops, and corporate events.",
    email: site.email.speaking,
  },
  {
    title: "General",
    body: "Reader notes, questions, and everything else.",
    email: site.email.general,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about burning fuel better."
        lead="Whether you're booking a guest, planning an event, or just finished the book, Don would love to hear from you."
      />

      <section data-theme="light" className="bg-cloud-50 py-24 text-ocean-900 md:py-32">
        <div className="container-x">
          <SectionLabel>Reach out</SectionLabel>
          <Reveal stagger={0.1} className="mt-12 grid gap-5 md:grid-cols-3">
            {channels.map((c) => (
              <article
                key={c.title}
                className="flex flex-col justify-between rounded-[1.75rem] bg-white p-8 ring-1 ring-ocean-900/8 md:min-h-[20rem] md:p-10"
              >
                <div>
                  <span className="flex size-12 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                    <Mail className="size-5" />
                  </span>
                  <h2 className="mt-8 text-[1.6rem] font-light tracking-[-0.01em]">{c.title}</h2>
                  <p className="mt-3 leading-relaxed text-ocean-900/70">{c.body}</p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${c.email}`}
                    className="group inline-flex items-center gap-2 break-all text-[0.98rem] font-medium text-ocean-900 hover:text-sky-600"
                  >
                    {c.email}
                    <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <CopyButton
                    text={c.email}
                    label="Copy"
                    className="text-ocean-900 ring-ocean-900/15 hover:bg-sky-100"
                  />
                </div>
              </article>
            ))}
          </Reveal>

          <Reveal className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ocean-900/10 pt-10">
            <span className="eyebrow text-ocean-700">Follow Don</span>
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-lg font-light hover:text-sky-600"
              >
                {s.label}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      <FreeChapter index={null} />
    </>
  );
}
