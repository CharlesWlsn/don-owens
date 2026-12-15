import { Atmosphere } from "@/components/motion/Atmosphere";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Book3D } from "@/components/ui/Book3D";
import { Button } from "@/components/ui/Button";
import { book } from "@/content/site";

export function FinalCta() {
  return (
    <section
      id="buy"
      data-theme="dark"
      aria-labelledby="buy-title"
      className="grain relative isolate overflow-hidden bg-smog-900 py-28 text-white md:py-40"
    >
      <Parallax speed={16} className="absolute inset-x-0 -top-[15%] -z-10 h-[130%]">
        <div aria-hidden="true" className="size-full bg-[url(/textures/smoke.webp)] bg-cover bg-center opacity-70" />
        <Atmosphere kind="smoke" />
      </Parallax>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-smog-950/60 via-transparent to-smog-950/80"
      />

      <div className="container-x grid items-center gap-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="eyebrow text-steel-300">Available now</p>
          <SplitHeading
            id="buy-title"
            as="h2"
            className="display mt-8 text-[clamp(2.6rem,6.6vw,6.2rem)] font-light"
          >
            Burn fuel better. Starting today.
          </SplitHeading>
          <Reveal>
            <p className="mt-8 max-w-lg text-[1.08rem] leading-relaxed text-steel-300">{book.hook}</p>
          </Reveal>
          <Reveal stagger={0.1} className="mt-10 flex flex-wrap gap-3">
            {book.amazon.formats.map((f, i) => (
              <Button key={f.label} href={f.href} variant={i === 0 ? "primary" : "outline-dark"} size="lg">
                {f.label} on Amazon
              </Button>
            ))}
          </Reveal>
        </div>
        <div className="flex justify-center md:col-span-5">
          <Book3D width="min(60vw, 300px)" rotate={26} interactive />
        </div>
      </div>
    </section>
  );
}
