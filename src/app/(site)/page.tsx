import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { BentoGrid, Hero } from "@/features/home";

// Title and description come from the root layout: this page is the person.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <div>
      <Container>
        <Hero />
      </Container>
      <div className="mx-auto max-w-4xl">
        <BentoGrid />
      </div>
    </div>
  );
}
