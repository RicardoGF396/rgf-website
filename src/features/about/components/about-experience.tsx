import { jobs } from "../lib/resume";
import { AboutSection } from "./about-section";
import { ResumeList } from "./resume-list";

export function AboutExperience() {
  const entries = jobs.map((job) => ({
    title: job.company,
    subtitle: job.role,
    meta: job.period,
  }));

  return (
    <AboutSection title="Experience">
      <ResumeList entries={entries} />
    </AboutSection>
  );
}
