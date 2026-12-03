export type Job = {
  company: string;
  role: string;
  period: string;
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
