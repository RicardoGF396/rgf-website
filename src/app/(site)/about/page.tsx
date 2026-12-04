import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import {
  AboutCertifications,
  AboutEducation,
  AboutExperience,
  AboutIntro,
  AboutSkills,
  AboutWelcome,
  AboutWork,
} from "@/features/about";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <Container>
      <AboutWelcome />
      <AboutIntro />
      <AboutWork />
      <AboutExperience />
      <AboutSkills />
      <AboutEducation />
      <AboutCertifications />
    </Container>
  );
}
