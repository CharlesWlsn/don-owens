import { Atmosphere } from "@/components/motion/Atmosphere";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { praise } from "@/content/site";

function QuoteCard({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <figure className="flex w-[22rem] shrink-0 flex-col justify-between rounded-3xl bg-white p-7 ring-1 ring-ocean-900/8 md:w-[26rem]">
      <blockquote className="text-[1.05rem] leading-relaxed text-ocean-900">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 text-sm">
        <span aria-hidden="true" className="flex gap-0.5 text-sky-500">
          {"★★★★★"}
        </span>
        <span className="text-ocean-900/70">
          {name} · {role}
        </span>
      </figcaption>
    </figure>
  );
}

export function Praise() {
  const half = Math.ceil(praise.quotes.length / 2);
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
          </Reveal>
        </figure>
      </div>

      <div className="mt-20 flex flex-col gap-5 md:mt-24">
        <Marquee duration={70}>
          {praise.quotes.slice(0, half).map((q) => (
            <QuoteCard key={q.quote} {...q} />
          ))}
          {praise.quotes.slice(0, half).map((q) => (
            <QuoteCard key={`${q.quote}-b`} {...q} />
          ))}
        </Marquee>
        <Marquee duration={80} reverse>
          {praise.quotes.slice(half).map((q) => (
            <QuoteCard key={q.quote} {...q} />
          ))}
          {praise.quotes.slice(half).map((q) => (
            <QuoteCard key={`${q.quote}-b`} {...q} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
