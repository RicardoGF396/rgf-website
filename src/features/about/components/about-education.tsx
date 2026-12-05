import { degrees } from "@/lib/qualifications";

import { AboutSection } from "./about-section";
import { ResumeList } from "./resume-list";

export function AboutEducation() {
  const entries = degrees.map((degree) => ({
    title: degree.school,
    subtitle: degree.degree,
    note: degree.note,
  }));

  return (
    <AboutSection title="Education">
      <ResumeList entries={entries} />
    </AboutSection>
  );
}
