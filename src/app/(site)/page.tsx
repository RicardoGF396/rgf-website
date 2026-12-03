import { Container } from "@/components/ui/container";
import { BentoGrid, Hero } from "@/features/home";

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
