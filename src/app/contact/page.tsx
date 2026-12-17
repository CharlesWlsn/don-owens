import type { Metadata } from "next";
import { contact, site } from "@/content/site";
import { ContactHero } from "./ContactHero";

export const metadata: Metadata = {
  title: "Contact",
  description: `${contact.lead} Email ${site.author} at ${contact.email}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactHero />;
}
