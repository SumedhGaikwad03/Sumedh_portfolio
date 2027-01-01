export interface ExperienceEntry {
  role: string;
  company: string;
  location?: string;
  period: string;
  paragraphs?: string[];
  points?: string[];
  links?: { label: string; href: string; external?: boolean }[];
}

export const experienceData: ExperienceEntry[] = [
  {
    role: "Freelance Software Engineer, Sole Developer",
    company: "Virtual Reality",
    location: "Pune",
    period: "Aug 2025 · Jul–Sep 2026",
    paragraphs: [
      "It began with a simple landing page that sent enquiries straight into Google Sheets. I built it, shipped it, and the founder was impressed.",
      "So I offered to go further: a full website to give the firm, one of Pune's top real estate brokerages, a proper online presence, plus a CRM to run the business behind it.",
      "From July to September 2026, I built both, including rentals, visit scheduling, lead alerts, and search-friendly property pages.",
      "Today their team uses it daily to manage listings, media, and buyer enquiries.",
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
