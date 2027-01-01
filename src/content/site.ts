export interface SiteProfile {
  name: string;
  title: string;
  location: string;
  status: string;
  contactStatusLine: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  x: string;
  resumeUrl: string;
}

export interface CurrentlyBuildingData {
  name: string;
  badge: string;
  headlineLine: string;
  subline: string;
}

export const siteProfile: SiteProfile = {
  name: "Sumedh Gaikwad",
  title: "Applied AI Engineer | Full-Stack & Backend Developer",
  location: "From Pune · currently in Noida",
  status: "Open to work",
  contactStatusLine: "Open to work · From Pune, currently in Noida · Remote friendly",
  bio: "I'm Sumedh, a computer engineering graduate with honours in AI and ML, from Pune and currently in Noida. I'm curious about all things tech, and I love turning that curiosity into a little magic — things that are live, useful, and fun to try.",
  email: "sumedhgaikwad.dev@gmail.com",
  github: "https://github.com/SumedhGaikwad03",
  linkedin: "https://www.linkedin.com/in/sumedh-gaikwad-8b95292a6/",
  x: "https://x.com/Suuumedhh",
  resumeUrl: "/resume.pdf",
};

export const currentlyBuilding: CurrentlyBuildingData = {
  name: "AI App Builder with self-verifying code generation",
  badge: "In progress",
  headlineLine: "Prompt it. Generate it. Break it. Fix it. Ship it.",
  subline: "Every build is checked. Failures go back into the loop until it passes.",
};

export const currentFocusText =
  "Currently building self-verifying AI workflows and scalable TypeScript systems.";
