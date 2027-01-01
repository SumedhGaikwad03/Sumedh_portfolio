export interface ExperienceEntry {
  role: string;
  company: string;
  location?: string;
  period: string;
  points: string[];
  links?: { label: string; href: string; external?: boolean }[];
}

export const experienceData: ExperienceEntry[] = [
  {
    role: "Freelance Software Engineer & Sole Tech Lead",
    company: "Virtual2Reality",
    location: "Pune",
    period: "Aug 2025 · Jul–Sep 2026",
    points: [
      "Started in August 2025 with a clean landing page that sent property enquiries straight into Google Sheets.",
      "The founder liked how it shipped, so I offered to build out the full platform and internal CRM — owning the build from July to September 2026 and hardening it through December.",
      "Their team relies on it every day to manage properties, media, and buyer enquiries.",
    ],
    links: [
      { label: "virtual2reality.in", href: "https://www.virtual2reality.in/", external: true },
      { label: "Case study", href: "/projects/virtual2reality", external: false },
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Actima Software",
    location: "Pune",
    period: "Jan 2025 — Aug 2025",
    points: [
      "Built and maintained frontend and backend features for client projects, working on REST APIs and database integrations alongside senior engineers.",
    ],
  },
];
