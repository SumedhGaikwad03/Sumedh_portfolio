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

export const siteProfile: SiteProfile = {
  name: "Sumedh Gaikwad",
  title: "Applied AI Engineer | Full-Stack Developer",
  location: "Pune, India",
  status: "OPEN_TO_WORK",
  bio: "I build production TypeScript systems, event-driven backends and loop-engineered AI applications, deployed with Docker on Linux VMs and AWS.",
  email: "sumedhgaikwad.dev@gmail.com",
  github: "https://github.com/SumedhGaikwad03",
  linkedin: "https://www.linkedin.com/in/sumedh-gaikwad-8b95292a6/",
  x: "https://x.com/Suuumedhh",
  resumeUrl: "/resume.pdf",
};

export const summaryText =
  "Perps, my event-driven futures exchange, runs on an AWS EC2 VM. I am now working on AI and loop engineering: prompt, generate, build and verify, self-heal.";

export const currentlyBuilding: CurrentlyBuildingData = {
  name: "AI App Builder (Lovable-Scale Replica)",
  badge: "IN_PROGRESS",
  description:
    "An AI app builder designed to behave as close to a production system as I can make it, applying the cloud deployment practice I learned running Perps on an AWS VM.",
  steps: [
    { num: "01", label: "PROMPT" },
    { num: "02", label: "GENERATE" },
    { num: "03", label: "BUILD & VERIFY" },
    { num: "04", label: "SELF-HEAL" },
  ],
  loopBackLabel: "04 -> 03 retry loop until build & runtime checks pass",
};

export const currentFocusText =
  "AI and loop engineering, and production cloud deployment.";
