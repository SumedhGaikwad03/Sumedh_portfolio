import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { siteProfile } from "../content";
import { useTheme } from "../hooks/useTheme";
import {
  CheckIcon,
  GitHubIcon,
  HomeIcon,
  LinkedInIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
  XIcon,
} from "./Icons";

function getDockTransform(hoveredIdx: number | null, idx: number): string {
  if (hoveredIdx === null) return "translate3d(0, 0, 0) scale(1)";
  if (hoveredIdx === idx) return "translate3d(0, -6px, 0) scale(1.22)";
  const delta = idx - hoveredIdx;
  if (Math.abs(delta) === 1) {
    return `translate3d(${delta * 3}px, -3px, 0) scale(1.1)`;
  }
  return `translate3d(${delta > 0 ? 4 : -4}px, 0, 0) scale(1)`;
}

export default function BottomDock() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(siteProfile.email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const input = document.createElement("input");
        input.value = siteProfile.email;
        input.setAttribute("readonly", "true");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        ok = document.execCommand("copy");
        document.body.removeChild(input);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const tooltipLabels = [
    "Home",
    "GitHub",
    "LinkedIn",
    "X",
    copied ? "Copied!" : "Copy email",
    isDark ? "Light mode" : "Dark mode",
  ];

  const activeTooltip = copied
    ? `Copied ${siteProfile.email}`
    : hoveredIdx !== null
    ? tooltipLabels[hoveredIdx]
    : "";

  return (
    <div className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none">
      {/* Floating frosted tooltip above dock */}
      <div
        aria-live="polite"
        className={`rounded-full border border-border glass-dock px-3.5 py-1 text-[14px] font-medium text-text interactive-control ${
          activeTooltip ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
        }`}
      >
        {activeTooltip}
      </div>

      <nav
        aria-label="Quick dock"
        onMouseLeave={() => setHoveredIdx(null)}
        className="pointer-events-auto flex items-center gap-2 rounded-full border border-border glass-dock px-2.5 sm:px-3 py-2"
      >
        {/* 0: Home (44px touch target + active glow) */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          onMouseEnter={() => setHoveredIdx(0)}
          onFocus={() => setHoveredIdx(0)}
          onBlur={() => setHoveredIdx(null)}
          aria-label="Home"
          style={{ transform: getDockTransform(hoveredIdx, 0) }}
          className={`interactive-control origin-bottom inline-flex h-11 w-11 items-center justify-center rounded-full border bg-surface-2/85 ${
            isHome
              ? "dock-active-glow text-text"
              : "border-border text-muted hover:text-text hover:border-border-hover"
          }`}
        >
          <HomeIcon className="w-[18px] h-[18px]" />
        </Link>

        {/* 1: GitHub */}
        <a
          href={siteProfile.github}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHoveredIdx(1)}
          onFocus={() => setHoveredIdx(1)}
          onBlur={() => setHoveredIdx(null)}
          aria-label="GitHub"
          style={{ transform: getDockTransform(hoveredIdx, 1) }}
          className="interactive-control origin-bottom inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-2/85 text-muted hover:text-text hover:border-border-hover"
        >
          <GitHubIcon className="w-[18px] h-[18px]" />
        </a>

        {/* 2: LinkedIn */}
        <a
          href={siteProfile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHoveredIdx(2)}
          onFocus={() => setHoveredIdx(2)}
          onBlur={() => setHoveredIdx(null)}
          aria-label="LinkedIn"
          style={{ transform: getDockTransform(hoveredIdx, 2) }}
          className="interactive-control origin-bottom inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-2/85 text-muted hover:text-text hover:border-border-hover"
        >
          <LinkedInIcon className="w-[18px] h-[18px]" />
        </a>

        {/* 3: X */}
        <a
          href={siteProfile.x}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHoveredIdx(3)}
          onFocus={() => setHoveredIdx(3)}
          onBlur={() => setHoveredIdx(null)}
          aria-label="X"
          style={{ transform: getDockTransform(hoveredIdx, 3) }}
          className="interactive-control origin-bottom inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-2/85 text-muted hover:text-text hover:border-border-hover"
        >
          <XIcon className="w-[17px] h-[17px]" />
        </a>

        {/* 4: Copy Email */}
        <button
          type="button"
          onClick={handleCopyEmail}
          onMouseEnter={() => setHoveredIdx(4)}
          onFocus={() => setHoveredIdx(4)}
          onBlur={() => setHoveredIdx(null)}
          aria-label="Copy email address"
          style={{ transform: getDockTransform(hoveredIdx, 4) }}
          className="interactive-control origin-bottom inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-2/85 text-muted hover:text-text hover:border-border-hover cursor-pointer"
        >
          {copied ? (
            <CheckIcon className="w-[18px] h-[18px] text-text copy-check-pop" />
          ) : (
            <MailIcon className="w-[18px] h-[18px]" />
          )}
        </button>

        <span aria-hidden="true" className="mx-0.5 h-6 w-px bg-border" />

        {/* 5: Theme Switcher */}
        <button
          type="button"
          onClick={toggleTheme}
          onMouseEnter={() => setHoveredIdx(5)}
          onFocus={() => setHoveredIdx(5)}
          onBlur={() => setHoveredIdx(null)}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={isDark}
          style={{ transform: getDockTransform(hoveredIdx, 5) }}
          className="interactive-control origin-bottom inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-2/85 text-text hover:border-border-hover cursor-pointer"
        >
          {isDark ? (
            <SunIcon className="w-[18px] h-[18px]" />
          ) : (
            <MoonIcon className="w-[18px] h-[18px]" />
          )}
        </button>
      </nav>
    </div>
  );
}
