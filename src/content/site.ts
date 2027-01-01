export interface SiteProfile {
  name: string;
  title: string;
  location: string;
  status: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  x: string;
  resumeUrl: string;
}

export interface LoopStep {
  num: string;
  label: string;
}

export interface CurrentlyBuildingData {
  name: string;
  badge: string;
  description: string;
  steps: LoopStep[];
  loopBackLabel: string;
}

export interface EngineeringPrinciple {
  title: string;
  detail: string;
}

export const siteProfile: SiteProfile = {
  name: "Sumedh Gaikwad",
  title: "Applied AI Engineer | Full-Stack Developer",
  location: "Pune, India",
  status: "OPEN_TO_WORK",
  bio: "I'm Sumedh, an applied AI and full-stack engineer in Pune. Every schema, queue, and boundary exists for a reason — from Perps on AWS EC2 to self-verifying AI loops.",
  email: "sumedhgaikwad.dev@gmail.com",
  github: "https://github.com/SumedhGaikwad03",
  linkedin: "https://www.linkedin.com/in/sumedh-gaikwad-8b95292a6/",
  x: "https://x.com/Suuumedhh",
  resumeUrl: "/resume.pdf",
};

export const engineeringPrinciples: EngineeringPrinciple[] = [
  {
    title: "Correctness > Cleverness",
    detail: "Exact precision and tested state transitions first — zero silent drift.",
  },
  {
    title: "Evidence > Claims",
    detail: "Real build verification and deterministic invariants over vanity metrics.",
  },
  {
    title: "Explicit State > Hidden Magic",
    detail: "Typed contracts, connection counts, and predictable queue boundaries.",
  },
  {
    title: "Boring Infra > Fragile Abstractions",
    detail: "PostgreSQL, Redis, Docker, and Linux VMs over unnecessary complexity.",
  },
];

export const summaryText =
  "Obsessed with correctness, architecture, and the details users actually notice — turning constraints into fast TypeScript backends and verified AI loops.";

export const currentlyBuilding: CurrentlyBuildingData = {
  name: "AI App Builder (Lovable-Scale Replica)",
  badge: "IN_PROGRESS",
  description:
    "An AI app builder engineered to verify generated code inside real build and runtime loops, applying the AWS and Docker workflows proven on Perps.",
  steps: [
    { num: "01", label: "PROMPT" },
    { num: "02", label: "GENERATE" },
    { num: "03", label: "BUILD & VERIFY" },
    { num: "04", label: "SELF-HEAL" },
  ],
  loopBackLabel: "04 -> 03 retries until build and runtime checks pass",
};

export const currentFocusText =
  "First-principles Applied AI engineering, verification loops, and reliable cloud deployments.";
