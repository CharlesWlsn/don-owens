import { author, book, site } from "@/content/site";

/** Book + Person structured data for search engines and AI crawlers. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Book",
        "@id": `${site.url}/#book`,
        name: `${book.title}: ${book.subtitle}`,
        alternateName: book.title,
        author: { "@id": `${site.url}/#author` },
        image: `${site.url}${book.cover.src}`,
        description: site.description,
        url: `${site.url}/book`,
        bookFormat: ["https://schema.org/Paperback", "https://schema.org/EBook"],
        inLanguage: "en",
        genre: ["Climate change", "Environmental science", "Energy"],
        offers: book.amazon.formats.map((f) => ({
          "@type": "Offer",
          url: f.href,
          seller: { "@type": "Organization", name: "Amazon" },
          availability: "https://schema.org/InStock",
        })),
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#author`,
        name: author.name,
        description: author.credential,
        url: `${site.url}/about`,
        jobTitle: ["Engineer", "Lawyer", "Author"],
        sameAs: site.socials.map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
