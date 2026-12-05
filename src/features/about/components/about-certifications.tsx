import { CERTIFICATIONS_URL, certifications } from "@/lib/qualifications";

import { AboutSection } from "./about-section";
import { ResumeList } from "./resume-list";

export function AboutCertifications() {
  const entries = certifications.map((certification) => ({
    title: certification.name,
    subtitle: certification.issuer,
    meta: certification.issued,
  }));

  return (
    <AboutSection title="Certifications">
      <ResumeList entries={entries} />
      <a
        href={CERTIFICATIONS_URL}
        target="_blank"
        rel="noreferrer"
        className="self-start text-sm font-medium text-zinc-500 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline"
      >
        View credentials on LinkedIn →
      </a>
    </AboutSection>
  );
}
