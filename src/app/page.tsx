import { AuthorTeaser } from "@/components/home/AuthorTeaser";
import { FinalCta } from "@/components/home/FinalCta";
import { FreeChapter } from "@/components/home/FreeChapter";
import { Hero } from "@/components/home/Hero";
import { InsideBook } from "@/components/home/InsideBook";
import { Praise } from "@/components/home/Praise";
import { Problem } from "@/components/home/Problem";
import { Turn } from "@/components/home/Turn";
import { JsonLd } from "@/components/JsonLd";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Hero />
      <Problem />
      <Turn />
      <InsideBook />
      <AuthorTeaser />
      <Praise />
      <FreeChapter />
      <FinalCta />
    </>
  );
}
