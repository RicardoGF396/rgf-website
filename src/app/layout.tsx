import type { Metadata } from "next";
import { Inter, Shantell_Sans } from "next/font/google";

import { StructuredData } from "@/components/structured-data";
import { siteConfig } from "@/config/site";
import { personSchema } from "@/lib/person-schema";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const shantellSans = Shantell_Sans({
  variable: "--font-shantell",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Everything below, and every canonical set per page, resolves against this.
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.person.name} — ${siteConfig.person.jobTitle}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // The full name is what a search for the person matches; the nickname is
  // what someone who has met him would type.
  keywords: [siteConfig.person.name, siteConfig.person.alternateName, siteConfig.person.jobTitle],
  authors: [{ name: siteConfig.person.name, url: siteConfig.url }],
  creator: siteConfig.person.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: siteConfig.url,
    title: `${siteConfig.person.name} — ${siteConfig.person.jobTitle}`,
    description: siteConfig.description,
    locale: "en_US",
  },
  // "summary_large_image": with an opengraph-image to show, the wide card.
  twitter: {
    card: "summary_large_image",
    title: siteConfig.person.name,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${shantellSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-page">
        {/* Each section brings its own chrome (header, <main>, footer):
            see (site)/layout.tsx and projects/layout.tsx. */}
        {children}
        {/* The CV as data, on every page: an agent that lands anywhere gets
            the whole identity without having to parse the prose. */}
        <StructuredData data={personSchema} />
      </body>
    </html>
  );
}
