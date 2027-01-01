import { stackGroups } from "../content";

function TechBadgeIcon({ name }: { name: string }) {
  const n = name.toLowerCase();

  if (n.includes("typescript")) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-[3px] bg-[#3178C6] font-mono text-[9px] font-bold text-white shrink-0"
      >
        TS
      </span>
    );
  }
  if (n.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.6" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
        <circle cx="12" cy="12" r="2.2" fill="#61DAFB" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (n.includes("node")) {
    return (
      <svg viewBox="0 0 24 24" fill="#5FA04E" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
        <path d="M12 2l8.5 4.9v10.2L12 22l-8.5-4.9V6.9L12 2zm0 2.3L5.5 8v8L12 19.7 18.5 16V8L12 4.3z" />
      </svg>
    );
  }
  if (n.includes("express")) {
    return (
      <span aria-hidden="true" className="font-mono text-[12px] font-semibold text-muted shrink-0">
        ex
      </span>
    );
  }
  if (n.includes("bun")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
        <ellipse cx="12" cy="13" rx="8.5" ry="6.5" fill="#FBF0DF" stroke="#D4B483" strokeWidth="1.2" />
        <circle cx="9.2" cy="12" r="1" fill="#1E1E22" />
        <circle cx="14.8" cy="12" r="1" fill="#1E1E22" />
      </svg>
    );
  }
  if (n.includes("fastapi")) {
    return (
      <svg viewBox="0 0 24 24" fill="#009688" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M13 6.5L8.2 13h3.5l-.7 4.5 4.8-6.5h-3.5l.7-4.5z" fill="#FFFFFF" />
      </svg>
    );
  }
  if (n.includes("postgres") || n.includes("pgvector")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#4169E1" strokeWidth="1.8" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" />
        <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" />
        <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
      </svg>
    );
  }
  if (n.includes("prisma")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true" className="h-[18px] w-[18px] text-text shrink-0">
        <path d="M12 3L4 17.5 11.5 21 20 16.5 12 3z" />
      </svg>
    );
  }
  if (n.includes("redis")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
        <path d="M12 4L3.5 8 12 12l8.5-4L12 4zm-8.5 7.5L12 15.5l8.5-4M3.5 15L12 19l8.5-4" />
      </svg>
    );
  }
  if (n.includes("mongo")) {
    return (
      <svg viewBox="0 0 24 24" fill="#47A248" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
        <path d="M12 3c3.5 4.2 5 7.6 5 10.6 0 3.1-2.2 5.4-5 6.9-2.8-1.5-5-3.8-5-6.9C7 10.6 8.5 7.2 12 3z" />
      </svg>
    );
  }
  if (n.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" fill="#2496ED" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
        <rect x="4" y="10" width="3" height="2.5" rx="0.4" />
        <rect x="8" y="10" width="3" height="2.5" rx="0.4" />
        <rect x="12" y="10" width="3" height="2.5" rx="0.4" />
        <rect x="8" y="6.8" width="3" height="2.5" rx="0.4" />
        <path d="M3 13.5h15.5c1.8 0 2.8-1 3.2-2-.8-.4-1.7-.4-2.2 0-.3 4-3.8 6.5-8.5 6.5C6.2 18 3.2 16.2 3 13.5z" />
      </svg>
    );
  }
  if (n.includes("aws")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
        <path d="M4.5 14.5c4.5 3.5 10.5 3.5 15 0" />
        <path d="M17.5 13.5l2 1-1 2" />
        <path d="M7 10l2-4.5L11 10M13 10l1.5-4.5L16 10l1.5-4.5" />
      </svg>
    );
  }
  if (n.includes("linux")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FACC15" strokeWidth="1.7" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
        <circle cx="12" cy="8.5" r="4" />
        <path d="M7 19c0-3 2.2-5.5 5-5.5s5 2.5 5 5.5" />
      </svg>
    );
  }
  if (n.includes("caddy") || n.includes("cloudflare")) {
    return (
      <svg viewBox="0 0 24 24" fill="#F38020" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
        <path d="M6.5 16.5h11a3.5 3.5 0 00.5-6.96 5 5 0 00-9.6-1.3A3.5 3.5 0 006.5 16.5z" />
      </svg>
    );
  }
  if (n.includes("github actions")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-[18px] w-[18px] text-text shrink-0">
        <circle cx="7" cy="6" r="2.2" />
        <circle cx="7" cy="18" r="2.2" />
        <circle cx="17" cy="12" r="2.2" />
        <path d="M9 7.2l6 3.8M9 16.8l6-3.8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-[18px] w-[18px] text-text shrink-0">
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function SkillPills() {
  const allSkills = stackGroups.flatMap((group) => group.items);

  return (
    <ul className="flex flex-wrap gap-2.5" aria-label="Technical skills">
      {allSkills.map((skill) => (
        <li
          key={skill}
          className="inline-flex items-center gap-2.5 rounded-[10px] border border-border bg-surface px-4 py-2 text-[14.5px] font-medium text-text hover:border-border-hover hover:bg-surface-2 interactive-control"
        >
          <TechBadgeIcon name={skill} />
          <span>{skill}</span>
        </li>
      ))}
    </ul>
  );
}
