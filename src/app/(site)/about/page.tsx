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
  description:
    "The CV of Ricardo González Flores: roles at Cloudgenia, Wicode, Zeeto and CBQA Solutions, the projects behind each one, skills, education and certifications.",
  alternates: { canonical: "/about" },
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
