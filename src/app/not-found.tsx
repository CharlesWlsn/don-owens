import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section
      data-theme="dark"
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-smog-900 text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url(/textures/smoke.webp)] bg-cover bg-center" />
      <div className="container-x py-40 text-center">
        <p className="eyebrow text-sky-300">Error 404</p>
        <h1 className="display grad-text grad-silver-sky mt-8 text-[clamp(5rem,18vw,14rem)] font-extralight">404</h1>
        <p className="mx-auto mt-6 max-w-md text-[1.1rem] leading-relaxed text-steel-300">
          This page got lost in the smog. Let&apos;s get you back to clearer skies.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" size="lg">
            Back home
          </Button>
          <Button href="/book" variant="outline-dark" size="lg">
            About the book
          </Button>
        </div>
      </div>
    </section>
  );
}
