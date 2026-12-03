import type { ReactNode } from "react";

import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";

// Pages that carry the site header and footer. The parentheses keep `(site)`
// out of the URL: this folder only decides which routes share this layout.
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
