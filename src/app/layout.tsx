import type { Metadata } from "next";
import { Inter, Shantell_Sans } from "next/font/google";

import { siteConfig } from "@/config/site";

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
  title: {
    default: siteConfig.name,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${shantellSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-page">
        {/* Each section brings its own chrome (header, <main>, footer):
            see (site)/layout.tsx and projects/layout.tsx. */}
        {children}
      </body>
    </html>
  );
}
