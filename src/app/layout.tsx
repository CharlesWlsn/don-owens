import type { Metadata, Viewport } from "next";
import { Inter, Lexend_Exa } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Footer } from "@/components/ui/Footer";
import { Nav } from "@/components/ui/Nav";
import { site } from "@/content/site";
import "./globals.css";

const display = Lexend_Exa({
  variable: "--font-lexend-exa",
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline} | ${site.author}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author }],
  keywords: [
    "Burn Fuel Better",
    "Don Owens",
    "climate change book",
    "climate solutions",
    "fuel efficiency",
    "emissions",
    "climate optimism",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} by ${site.author}`,
    description: site.description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} by ${site.author}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1314",
  colorScheme: "dark light",
};

// Runs before paint: marks that JS + motion are available so the hero can
// start hidden and choreograph itself in, without hiding content otherwise.
// After load it adds `atmo-ready`, which lets the drifting smoke/cloud sprites
// download without competing with the cover image for LCP.
const introScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-intro','js-motion')}}catch(e){}addEventListener('load',function(){(window.requestIdleCallback||setTimeout)(function(){document.documentElement.classList.add('atmo-ready')})});`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-20 rounded-full bg-white px-5 py-3 text-sm text-ocean-900 shadow-lg transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
