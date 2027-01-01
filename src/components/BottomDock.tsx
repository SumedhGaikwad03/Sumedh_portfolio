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

function getDockGeometry(hoveredIdx: number | null, idx: number) {
  if (hoveredIdx === null) return { scale: 1, lift: 0, mx: 0 };
  if (hoveredIdx === idx) return { scale: 1.34, lift: -6, mx: 8 };
  if (Math.abs(hoveredIdx - idx) === 1) return { scale: 1.14, lift: -3, mx: 3 };
  return { scale: 1, lift: 0, mx: 0 };
}

export default function BottomDock() {
  const { pathname } = useLocation();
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

  const itemStyle = (idx: number) => {
    const { scale, lift, mx } = getDockGeometry(hoveredIdx, idx);
    return {
      transform: `translateY(${lift}px) scale(${scale})`,
      marginLeft: `${mx}px`,
      marginRight: `${mx}px`,
    };
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none">
      <div
        aria-live="polite"
        className={`rounded-full border border-border glass-dock px-3 py-1 font-mono text-[11.5px] text-text transition-all duration-150 ${
          activeTooltip ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
        }`}
      >
        {activeTooltip}
      </div>

      <nav
        aria-label="Quick dock"
        onMouseLeave={() => setHoveredIdx(null)}
        className="pointer-events-auto flex items-center gap-2 rounded-full border border-border glass-dock px-3 py-2"
      >
        {/* 0: Home */}
        <div className="relative flex flex-col items-center">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            onMouseEnter={() => setHoveredIdx(0)}
            onFocus={() => setHoveredIdx(0)}
            onBlur={() => setHoveredIdx(null)}
            aria-label="Home"
            style={itemStyle(0)}
            className="interactive-control origin-bottom inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-2/85 text-muted hover:text-text hover:border-border-hover"
          >
            <HomeIcon className="w-[17px] h-[17px]" />
          </Link>
          {pathname === "/" && (
            <span aria-hidden="true" className="mt-1 h-1 w-1 rounded-full bg-accent" />
          )}
        </div>

        {/* 1: GitHub */}
        <a
          href={siteProfile.github}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHoveredIdx(1)}
          onFocus={() => setHoveredIdx(1)}
          onBlur={() => setHoveredIdx(null)}
          aria-label="GitHub"
          style={itemStyle(1)}
          className="interactive-control origin-bottom inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-2/85 text-muted hover:text-text hover:border-border-hover"
        >
          <GitHubIcon className="w-[17px] h-[17px]" />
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
          style={itemStyle(2)}
          className="interactive-control origin-bottom inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-2/85 text-muted hover:text-text hover:border-border-hover"
        >
          <LinkedInIcon className="w-[17px] h-[17px]" />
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
          style={itemStyle(3)}
          className="interactive-control origin-bottom inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-2/85 text-muted hover:text-text hover:border-border-hover"
        >
          <XIcon className="w-[16px] h-[16px]" />
        </a>

        {/* 4: Copy Email */}
        <button
          type="button"
          onClick={handleCopyEmail}
          onMouseEnter={() => setHoveredIdx(4)}
          onFocus={() => setHoveredIdx(4)}
          onBlur={() => setHoveredIdx(null)}
          aria-label="Copy email address"
          style={itemStyle(4)}
          className="interactive-control origin-bottom inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-2/85 text-muted hover:text-text hover:border-border-hover cursor-pointer"
        >
          {copied ? (
            <CheckIcon className="w-[17px] h-[17px] text-accent copy-check-pop" />
          ) : (
            <MailIcon className="w-[17px] h-[17px]" />
          )}
        </button>

        <span aria-hidden="true" className="mx-1 h-6 w-px bg-border" />

        {/* 5: Theme Switcher */}
        <button
          type="button"
          onClick={toggleTheme}
          onMouseEnter={() => setHoveredIdx(5)}
          onFocus={() => setHoveredIdx(5)}
          onBlur={() => setHoveredIdx(null)}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={isDark}
          style={itemStyle(5)}
          className="interactive-control origin-bottom inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-2/85 text-accent hover:text-text hover:border-border-hover cursor-pointer"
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
