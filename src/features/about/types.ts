export type Job = {
  company: string;
  /** Square icon in `public/companies`; the corners are rounded in CSS. */
  logo: string;
  role: string;
  period: string;
  /** One line, always visible: what the job was, for a reader who is skimming. */
  summary: string;
  /** What I did there, behind the disclosure. A handful of short points. */
  highlights: string[];
  stack: string[];
};

export type Work = {
  name: string;
  /** Who it was built at or for. */
  company: string;
  year: string;
  /** One sentence: what the project was. `**bold**` marks what a recruiter skims for. */
  summary: string;
  stack: string[];
};

export type SkillGroup = {
  label: string;
  skills: string[];
};

export type Degree = {
  school: string;
  degree: string;
  note: string;
};

export type Certification = {
  name: string;
  issuer: string;
  issued: string;
};
