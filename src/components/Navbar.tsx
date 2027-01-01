import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { siteProfile } from "../content";
import { ArrowLeftIcon } from "./Icons";

const NAV_LINKS = [
  { id: "work", href: "/#work", label: "Work" },
  { id: "building", href: "/#building", label: "Building" },
  { id: "approach", href: "/#approach", label: "How I Work" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "skills", href: "/#skills", label: "Skills" },
  { id: "academics", href: "/#academics", label: "Academics" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (!isHome) {
      setActiveId("");
      return;
    }

    let rafId: number | null = null;

    const computeActive = () => {
      rafId = null;
      const heroEl = document.getElementById("hero");
      const vh = window.innerHeight || 800;

      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        if (heroRect.bottom > vh * 0.45 && window.scrollY < heroEl.offsetHeight * 0.58) {
          setActiveId("");
          return;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId("contact");
        return;
      }

      const probeY = Math.min(220, vh * 0.34);
      let current = "";

      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > 96) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [isHome]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 glass-bar">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex min-h-16 max-w-[1140px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2.5 sm:px-8"
      >
        {/* Cursive script logo stays in the header only */}
        <Link
          to="/"
          className="group relative min-w-0 py-1 text-text hover:opacity-85 interactive-control shrink-0"
        >
          <span className="signature-wordmark block truncate text-[28px] leading-none font-normal">
            {siteProfile.name}
          </span>
          <span
            aria-hidden="true"
            className="block h-[1.5px] w-full bg-border-hover group-hover:bg-text transition-colors"
          />
        </Link>

        {/* Proper full header navigation (visible across viewports, no dropdown) */}
        {isHome ? (
          <ul className="order-2 md:ml-auto flex w-full md:w-auto flex-wrap items-center md:justify-end gap-x-4 sm:gap-x-5 gap-y-1 border-t border-border/60 pt-2 md:border-t-0 md:pt-0">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`relative inline-block py-1 text-[14px] font-medium interactive-control ${
                      isActive ? "text-text" : "text-faint hover:text-text"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      style={{ transform: `scaleX(${isActive ? 1 : 0})` }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] origin-left bg-text transition-transform duration-150"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <Link
            to="/#work"
            className="group order-2 md:ml-auto inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-text interactive-control"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>All work</span>
          </Link>
        )}
      </nav>
    </header>
  );
}
