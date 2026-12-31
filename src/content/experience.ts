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
      "Aug 2025: Phase 1 landing page with Google Sheets enquiry capture.",
      "The founder was impressed; I offered to build the full platform and internal CRM, and built it (Jul–Sep 2026, hardened through Dec 2026).",
      "The client uses it daily.",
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
      "Built and maintained frontend and backend features for client projects, including REST APIs and database integration.",
    ],
  },
];
