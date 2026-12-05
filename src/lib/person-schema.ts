import { siteConfig } from "@/config/site";
import { certifications, degrees, skillGroups } from "@/lib/qualifications";
import { jobs } from "@/lib/resume";

/* The CV as schema.org JSON-LD.
 *
 * The page prose is for people; this is the same facts in the shape a crawler,
 * a search engine or an AI agent already knows how to read, so none of them has
 * to infer where a job ended or whether "Cocho" and "Ricardo González Flores"
 * are the same person. It is built from `resume.ts` and `qualifications.ts`,
 * so it cannot drift from what the page shows.
 *
 * Employment history uses `OrganizationRole`: schema.org's way of putting a
 * date range and a title around a plain `worksFor`. */

const { url, name: siteName, person, links } = siteConfig;

const PERSON_ID = `${url}/#person`;

// The Languages group is the one that belongs in `knowsLanguage` instead.
const SKILLS = skillGroups
  .filter((group) => group.label !== "Languages")
  .flatMap((group) => group.skills);

function employment() {
  return jobs.map((job) => ({
    "@type": "OrganizationRole",
    roleName: job.role,
    startDate: job.start,
    // JSON.stringify drops it: no end date is how schema.org says "ongoing".
    endDate: job.end ?? undefined,
    worksFor: { "@type": "Organization", name: job.company },
  }));
}

function education() {
  return degrees.map((degree) => ({
    "@type": "CollegeOrUniversity",
    name: degree.school,
  }));
}

function credentials() {
  return certifications.map((certification) => ({
    "@type": "EducationalOccupationalCredential",
    name: certification.name,
    recognizedBy: { "@type": "Organization", name: certification.issuer },
    dateCreated: certification.issued,
  }));
}

export const personSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: person.name,
      alternateName: person.alternateName,
      jobTitle: person.jobTitle,
      description: person.bio,
      url,
      mainEntityOfPage: `${url}/about`,
      email: `mailto:${links.email}`,
      // The profiles that prove the three names are one person.
      sameAs: [links.linkedin, links.github],
      address: {
        "@type": "PostalAddress",
        addressLocality: person.city,
        addressRegion: person.region,
        addressCountry: person.country,
      },
      knowsLanguage: person.languages,
      knowsAbout: SKILLS,
      worksFor: employment(),
      alumniOf: education(),
      hasCredential: credentials(),
    },
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      url,
      name: siteName,
      description: siteConfig.description,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
  ],
};
