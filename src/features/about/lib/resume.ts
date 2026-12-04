import type { Certification, Degree, Job, SkillGroup, Work } from "../types";

// Newest first. `summary` is all a skimming reader sees; `highlights` and
// `stack` open on demand.
export const jobs: Job[] = [
  {
    company: "Cloudgenia",
    logo: "/companies/cloudgenia.png",
    role: "UX/UI Design Lead → Fullstack & UX/UI Lead",
    period: "Jan 2026 — Nov 2026",
    summary:
      "Built the **design system behind 12 platforms** for the **Government of Guanajuato**, then led one of them as full-stack lead.",
    highlights: [
      "Created the design system shared by the government's 12 projects, running on **both Angular 20 and 21**.",
      "Stable from version 3 and **live in the 7 projects** then in development; **won over developers** who were committed to Ant Design.",
      "**Led a design team** that grew from one report to three, and kept Storybook and the Figma tokens in sync.",
      "Led the **Professional Social Service platform as full-stack developer**: design, Angular 21 and .NET, task assignment and PR reviews.",
      "Automated code checks on every commit, and a review against the client's rules before each merge to production.",
    ],
    stack: ["Angular", "TypeScript", ".NET", "JHipster", "Docker", "AWS", "Storybook", "Figma"],
  },
  {
    company: "Wicode",
    logo: "/companies/wicode.png",
    role: "Frontend Developer & UI/UX Designer Lead",
    period: "Nov 2024 — Present",
    summary:
      "UX/UI lead and front-end developer on **60+ products** at a software startup, across more than a dozen industries.",
    highlights: [
      "Design and prototypes for mobile apps, online stores, web apps, CRMs, ERPs and LMSs, in industries from logistics and finance to pharma, tourism and government.",
      "Clients include **Parque Bicentenario**, **SAPAL**, **ISSEG**, El Bosque Country Club, Capital Express and Carnicerías Chuys.",
      "To keep up with the volume, turned what repeated across projects into **Wicode's design system** and into **templates** for WordPress, Framer and Shopify, with an AI-assisted path from design to code.",
      "Build as well as design: WordPress with JavaScript and PHP, Shopify with Liquid, React component libraries and serverless functions.",
      "Worked on the **native iOS app for ISSEG pharmacies** in Swift: API integration and interfaces, so they can sell through an app of their own.",
      "**Redesigned Wicode's own brand**: logo, typography, colour, website, social media and merchandise.",
    ],
    stack: ["Figma", "Framer", "React", "Next.js", "Swift", "WordPress", "Shopify", "PHP"],
  },
  {
    company: "Zeeto",
    logo: "/companies/zeeto.png",
    role: "Front-end Developer & UI/UX Designer",
    period: "Dec 2024 — Dec 2025",
    summary:
      "Daily A/B tests that lifted **revenue per visitor 4–5%** across **30+ funnels**, and **sole developer** of an internal ad-generation platform.",
    highlights: [
      "Ran the whole experiment loop on **30+ monetization funnels** in finance, health and seasonal campaigns: design in Figma, code, add tracking, analyze, promote the winner, iterate.",
      "Consistent **4–5% gains in revenue per visitor**, worth **hundreds of thousands of dollars** to the company.",
      "Built a different experience for each funnel, including **games coded from scratch**, and designed the forms on Zeeto's own form platform.",
      "**Built Adgen alone** up to an internal alpha used by three people: batches of ad variants driven by UTM parameters, drawn on a Konva.js canvas and exported as HTML5 or PNG.",
      "Wrote image compression pipelines that took assets from **600KB–1MB down to about 90KB** with no visible quality loss.",
    ],
    stack: ["Next.js", "React", "Tailwind", "Zustand", "Konva.js", "GSAP", "Drupal", "Figma"],
  },
  {
    company: "Penteon",
    logo: "/companies/penteon.png",
    role: "Front-end Lead",
    period: "2024",
    summary:
      "**Rebuilt the front end** of an IoT building-monitoring platform in React and Next.js.",
    highlights: [
      "The product monitors the water, heating and electrical hardware of apartments, hotels and buildings, planned as a SaaS alongside the founders' IoT devices.",
      "Rewrote the existing front end, which ran on **outdated React with vulnerabilities** and inconsistent patterns.",
      "Worked with the back-end team to **standardize API requests** and plan sprints, and with the design team to improve the interfaces.",
    ],
    stack: ["React", "Next.js", "JavaScript"],
  },
  {
    company: "CBQA Solutions",
    logo: "/companies/cbqa.png",
    role: "Front-end Developer & UI/UX Design Lead",
    period: "Aug 2023 — Sep 2024",
    summary:
      "Front end and UX/UI for enterprise clients: a **picking system running in Heineken distribution centers**, plus work for **Toyota**.",
    highlights: [
      "Designed and built the front end of a web and mobile system that helps companies optimize warehouse picking, implemented in **several Heineken distribution centers in Mexico**: React on the web, offline-first Flutter on mobile.",
      "My first UX/UI work on complex systems rather than landing pages or stores; also designed for a **Toyota** project built around the plant's efficient-work methodology.",
      "**Led design for Orkos**, a launched app for registering belongings to share with insurers or the police in San Francisco: Figma, prototypes, client presentations, React and React Native.",
      "About **50% more user engagement** on the Flutter apps, and about **60% fewer production incidents** after integrating AWS and CI/CD.",
    ],
    stack: ["React", "Next.js", "React Native", "Flutter", "TypeScript", "AWS", "Figma"],
  },
  {
    company: "Setenal",
    logo: "/companies/setenal.png",
    role: "Front-end Developer & Designer",
    period: "2022 — 2023",
    summary:
      "**Sole designer**, and front-end developer, on the tire maintenance system **Holcim** used for its vehicles.",
    highlights: [
      "The system told Holcim when each tire was due for maintenance or replacement, which varied by vehicle and type of use.",
      "**Led the redesign**: the work happened in the field but the tool was a web panel, so I **designed a mobile app that replaced the paper forms** and brought part of the web workflow onto the device.",
      "The **only designer** on a team with three front-end developers; also built modules in React and JavaScript on the codebase in production.",
    ],
    stack: ["React", "Redux Toolkit", "JavaScript", "Figma"],
  },
  {
    company: "YoContigo",
    logo: "/companies/yocontigo.png",
    role: "Front-end Developer & UX/UI Designer (Intern)",
    period: "2021 — 2022",
    summary:
      "My first job: designed and built **15+ WordPress sites** for a software agency's clients, from LMS platforms to online stores.",
    highlights: [
      "Between **15 and 18 sites**: LMS platforms for chemical companies, landing pages for music businesses, online stores for footwear.",
      "**Handled each one end to end**: solution design, the build with Elementor and Flatsome plus custom JavaScript, HTML and CSS, and the store setup.",
      "Gathered requirements with clients, wrote the training manuals and presented the deliveries.",
      "Where designing and building stopped being two jobs to me.",
    ],
    stack: [
      "Figma",
      "Photoshop",
      "WordPress",
      "WooCommerce",
      "Elementor",
      "Flatsome",
      "JavaScript",
    ],
  },
];

// A few projects built inside other companies. Newest first.
export const works: Work[] = [
  {
    name: "SF-UI Library",
    company: "Cloudgenia",
    year: "2026",
    summary:
      "Component library for the Government of Guanajuato: **34 components** shared by twelve projects. I **led the design team** behind it.",
    stack: ["Angular", "TypeScript", "Tailwind CSS 4", "Storybook", "Figma"],
  },
  {
    name: "Social service platform",
    company: "Cloudgenia",
    year: "2026",
    summary:
      "Where **students find and enroll in social-service programs**, signing in with Google or Microsoft. I **designed the architecture and built it**.",
    stack: ["Angular", ".NET", "Keycloak", "Figma"],
  },
  {
    name: "Adgen",
    company: "Zeeto",
    year: "2025",
    summary:
      "Internal tool that produces ad creatives in large batches and exports them **up to 70% lighter**. **Built solo**.",
    stack: ["Next.js", "React", "Konva.js", "Zustand", "GSAP"],
  },
  {
    name: "Pura Banda",
    company: "Uanify",
    year: "2025",
    summary:
      "A radio station's app with live streaming and a favourite-band vote that drew **about 117,000 votes**. I **led UI/UX**.",
    stack: ["Flutter", "Next.js", "Node.js", "Figma"],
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
