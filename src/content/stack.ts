export interface StackGroup {
  category: string;
  items: string[];
}

export const stackGroups: StackGroup[] = [
  {
    category: "Languages/UI",
    items: ["TypeScript", "React"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "Bun", "FastAPI"],
  },
  {
    category: "Data",
    items: ["PostgreSQL", "Prisma ORM", "Redis Streams & Pub/Sub", "MongoDB", "pgvector"],
  },
  {
    category: "Infra",
    items: ["Docker", "AWS EC2/S3", "Linux VMs", "Caddy / Cloudflare Tunnel", "GitHub Actions CI/CD"],
  },
  {
    category: "AI",
    items: ["Applied AI / Loop Engineering"],
  },
];
