import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { siteProfile } from "../content";
import { ArrowLeftIcon, ArrowUpRightIcon, CloseIcon, MenuIcon } from "./Icons";

const NAV_LINKS = [
  { id: "work", href: "/#work", label: "Work" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "stack", href: "/#stack", label: "Skills" },
  { id: "academics", href: "/#academics", label: "Academics" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === "undefined") {
      setActiveId("");
      return;
    }

    const elements = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 glass-bar">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[820px] items-center justify-between gap-4 px-5 md:px-8"
      >
        {/* Cursive signature badge at top-left */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group relative min-w-0 py-1 text-accent hover:opacity-90 interactive-control"
        >
          <span className="signature-wordmark block truncate text-[28px] leading-none font-normal">
            {siteProfile.name}
          </span>
          <span
            aria-hidden="true"
            className="block h-[1.5px] w-full bg-accent/60 group-hover:bg-accent transition-colors"
          />
        </Link>

        {isHome ? (
          <ul className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`py-1 text-[14.5px] font-medium interactive-control ${
                      isActive ? "text-accent" : "text-text/90 hover:text-accent"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <Link
            to="/#work"
            className="group hidden md:inline-flex items-center gap-1.5 font-mono text-[13px] text-muted hover:text-accent interactive-control"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>All work</span>
          </Link>
        )}

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={siteProfile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden sm:inline-flex items-center gap-1.5 rounded-[7px] border border-border bg-surface/80 px-3 py-1.5 font-mono text-[12.5px] font-medium text-text hover:border-border-hover hover:bg-surface-2 interactive-control"
          >
            <span>Resume</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 text-accent arrow-shift" />
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-[7px] border border-border bg-surface text-muted hover:border-border-hover hover:text-text interactive-control"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-border bg-surface px-5 py-4"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-1 text-[15.5px] font-medium ${
                    activeId === item.id ? "text-accent" : "text-muted hover:text-accent"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-border">
              <a
                href={siteProfile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-1.5 font-mono text-[13.5px] font-medium text-accent"
              >
                <span>Resume</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
