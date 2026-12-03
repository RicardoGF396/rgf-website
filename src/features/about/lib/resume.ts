import type { Certification, Degree, Job, SkillGroup } from "../types";

// Newest first.
export const jobs: Job[] = [
  {
    company: "Cloudgenia",
    role: "UX/UI Design Lead → Fullstack & UX/UI Lead",
    period: "Jan 2026 — Nov 2026",
  },
  {
    company: "Wicode",
    role: "Frontend Developer & UI/UX Designer Lead",
    period: "Nov 2024 — Present",
  },
  {
    company: "Zeeto",
    role: "Front-end Developer & UI/UX Designer",
    period: "Dec 2024 — Dec 2025",
  },
  { company: "Penteon", role: "Front-end Lead", period: "2024" },
  {
    company: "CBQA Solutions",
    role: "Front-end Developer & UI/UX Design Lead",
    period: "Aug 2023 — Sep 2024",
  },
  { company: "Setenal", role: "Front-end Developer & Designer", period: "2022 — 2023" },
  {
    company: "YoContigo",
    role: "Front-end Developer & UX/UI Designer (Intern)",
    period: "2021 — 2022",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Design",
    skills: [
      "Figma",
      "Design systems",
      "Prototyping",
      "Storybook",
      "Photoshop",
      "Illustrator",
      "Motion graphics",
    ],
  },
  {
    label: "Front-end",
    skills: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind"],
  },
  { label: "CMS & e-commerce", skills: ["Framer", "Shopify", "WordPress", "WooCommerce"] },
  { label: "Mobile", skills: ["Flutter", "React Native", "Swift", "SwiftUI"] },
  {
    label: "State & UI",
    skills: [
      "Zustand",
      "Redux Toolkit",
      "ShadCN",
      "Ant Design",
      "Radix UI",
      "Konva.js",
      "GSAP",
      "Lottie",
    ],
  },
  {
    label: "Backend & data",
    skills: [
      "Node.js",
      ".NET",
      "Keycloak",
      "SSO (Google, Microsoft)",
      "Supabase",
      "PostgreSQL",
      "SQL Server",
      "Firebase",
    ],
  },
  {
    label: "Cloud & tooling",
    skills: ["AWS (Practitioner)", "Vercel", "Git", "GitHub", "CI/CD"],
  },
  {
    label: "Growth",
    skills: [
      "A/B testing",
      "Funnel optimization",
      "Looker",
      "Google Analytics",
      "Microsoft Clarity",
      "Google Search Console",
      "Meta Ads",
    ],
  },
  {
    label: "Process",
    skills: ["Spec-Driven Development", "Jira", "ClickUp", "Client presentations & training"],
  },
  { label: "Languages", skills: ["Spanish (native)", "English (B2)"] },
];

export const degrees: Degree[] = [
  {
    school: "La Salle Bajío University",
    degree: "BSc in Software Development and Computer Systems Engineering",
    note: "GPA 9.6 / 10 (approx. 3.84 / 4.0) — graduated with Academic Excellence.",
  },
];

// Where each credential can be verified.
export const CERTIFICATIONS_URL =
  "https://www.linkedin.com/in/ricardogf396/details/certifications/";

// Newest first, named as issued. The AWS Cloud Practitioner entry is the
// renewal (valid until Sep 2029); the original from Nov 2023 is left out.
export const certifications: Certification[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    issued: "Sep 2026",
  },
  {
    name: "AWS-DEVOPS-1: DevOps on AWS: Code, Build, and Test",
    issuer: "edX",
    issued: "Aug 2024",
  },
  { name: "React (Basic) Certificate", issuer: "HackerRank", issued: "Jul 2023" },
  { name: "JavaScript (Basic) Certificate", issuer: "HackerRank", issued: "Jun 2023" },
  { name: "Front End Development Libraries", issuer: "freeCodeCamp", issued: "Nov 2022" },
  {
    name: "WordPress Site Super Easy Crash Course for Beginners",
    issuer: "Udemy",
    issued: "Feb 2022",
  },
  { name: "JavaScript Algorithms and Data Structures", issuer: "freeCodeCamp", issued: "Jan 2022" },
  {
    name: "Angular para principiantes: Crea una aplicación real",
    issuer: "Udemy",
    issued: "Jan 2022",
  },
  { name: "Desarrollador Front-end", issuer: "Fundación Carlos Slim", issued: "Sep 2021" },
  { name: "Curador de Datos", issuer: "Fundación Carlos Slim", issued: "Aug 2021" },
  { name: "Reconversión Laboral", issuer: "Secretaría de Educación Pública", issued: "Aug 2021" },
  { name: "Responsive Web Design", issuer: "freeCodeCamp", issued: "Aug 2021" },
  { name: "Introducción al Desarrollo Web II", issuer: "Google España", issued: "Aug 2021" },
  { name: "Introducción al Desarrollo Web I", issuer: "Google España", issued: "Aug 2021" },
];
