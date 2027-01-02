import { useCallback, useEffect, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Link } from "react-router-dom";
import {
  siteProfile,
  currentlyBuilding,
  projectsData,
  experienceData,
  educationInfo,
  certificationInfo,
  currentFocusText,
} from "../content";
import { prefersReducedMotion } from "../hooks/useScrollProgress";
import CopyEmailButton from "../components/CopyEmailButton";
import FlickeringGrid, { type RippleTrigger } from "../components/FlickeringGrid";
import LoopFlow from "../components/LoopFlow";
import NameSticker from "../components/NameSticker";
import Reveal from "../components/Reveal";
import ScrollEditorialBand from "../components/ScrollEditorialBand";
import SectionHeading from "../components/SectionHeading";
import SkillPills from "../components/SkillPills";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "../components/Icons";

export default function Home() {
  const [rippleTrigger, setRippleTrigger] = useState<RippleTrigger | null>(null);

  useEffect(() => {
    document.title = `${siteProfile.name} — ${siteProfile.title}`;
  }, []);

  const handleShipLit = useCallback((rect: DOMRect) => {
    setRippleTrigger({
      id: Date.now(),
      clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 2,
    });
  }, []);

  const handleCardPointerMove = useCallback((e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }, []);

  const handleCardPointerLeave = useCallback((e: ReactPointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--spot-x", "-300px");
    e.currentTarget.style.setProperty("--spot-y", "-300px");
  }, []);

  const handleMagneticMove = useCallback((e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || prefersReducedMotion()) return;
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width / 2, 1);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height / 2, 1);
    const dx = Math.max(-5, Math.min(5, relX * 5));
    const dy = Math.max(-4, Math.min(4, relY * 4));
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  }, []);

  const handleMagneticLeave = useCallback((e: ReactPointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "translate3d(0, 0, 0)";
  }, []);

  return (
    <div className="mx-auto max-w-[1140px] px-5 pt-10 pb-28 sm:px-8 md:pt-14 md:pb-32 space-y-16 md:space-y-20">
      {/* 1. Hero — Name sticker (above headline on mobile, right column on desktop) + copy */}
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="relative pt-3 pb-6 md:pt-8 md:pb-8"
      >
        {/* Flickering square grid & subtle top ambient glow behind Hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -bottom-6 left-1/2 -translate-x-1/2 w-screen overflow-hidden z-0"
        >
          <div className="hero-ambient-glow absolute inset-0" />
          <FlickeringGrid maxAlpha={0.38} mintRatio={0.05} fadeBottom />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Right on desktop, above headline on mobile */}
          <div className="order-1 lg:order-2 lg:col-span-5 py-2 sm:py-3 min-w-0">
            <NameSticker />
          </div>

          <div className="order-2 lg:order-1 lg:col-span-7 space-y-6 min-w-0">
            <div className="space-y-3">
              <h1
                id="hero-heading"
                className="font-serif text-[clamp(38px,5.2vw,58px)] font-normal leading-[1.08] tracking-[-0.025em] text-text"
              >
                I build from{" "}
                <em className="italic font-normal bw-gradient-text">first principles</em>{" "}
                and ship to production.
              </h1>

              <p className="text-[18px] md:text-[20px] font-medium text-text">
                Applied AI Engineer <span className="text-faint px-1.5">|</span> Full-Stack &amp; Backend Developer
              </p>
            </div>

            <p className="max-w-[58ch] text-[16px] md:text-[17px] text-muted leading-[1.72]">
              {siteProfile.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="/#work"
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                className="group interactive-control inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-accent px-5 py-2.5 text-[15px] font-medium text-on-accent hover:opacity-90"
              >
                <span>View work</span>
                <ArrowRightIcon className="w-4 h-4 arrow-shift" />
              </a>

              <a
                href={siteProfile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                className="group interactive-control inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-border bg-surface/80 px-4 py-2.5 text-[15px] font-medium text-text hover:border-border-hover hover:bg-surface-2"
              >
                <span>Resume</span>
                <ArrowUpRightIcon className="w-4 h-4 text-muted arrow-shift" />
              </a>
            </div>

            {/* One quiet contact & social row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[14px] text-muted">
              <CopyEmailButton
                email={siteProfile.email}
                label={siteProfile.email}
                variant="inline"
              />
              <a
                href={siteProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group calm-link inline-flex items-center gap-1 hover:text-text"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
              </a>
              <a
                href={siteProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group calm-link inline-flex items-center gap-1 hover:text-text"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
              </a>
              <a
                href={siteProfile.x}
                target="_blank"
                rel="noopener noreferrer"
                className="group calm-link inline-flex items-center gap-1 hover:text-text"
              >
                <span>X</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Selected Work (Clean 3-card GitHub showcase with cursor mint spotlight) */}
      <Reveal>
        <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="work-heading" title="Selected Work" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projectsData.map((project) => (
              <article
                key={project.slug}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
                className="spotlight-card group glass-card overflow-hidden flex flex-col min-w-0 hover:border-border-hover interactive-control"
              >
                <div
                  aria-hidden="true"
                  className="spotlight-border-glow z-20"
                />

                <div className="relative h-48 overflow-hidden border-b border-border bg-bg">
                  <img
                    src={project.imageUrl}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      project.slug === "perps" ? "object-center" : "object-top"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4 min-w-0">
                  <div className="space-y-2 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-[22px] font-normal leading-snug text-text truncate">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="hover:text-muted interactive-control"
                        >
                          {project.name}
                        </Link>
                      </h3>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live site for ${project.name}`}
                        className="text-muted hover:text-text interactive-control shrink-0"
                      >
                        <ArrowUpRightIcon className="w-4 h-4 arrow-shift" />
                      </a>
                    </div>

                    {project.badge && (
                      <span className="inline-flex items-center rounded-[6px] border border-border-hover bg-surface-2 px-2.5 py-0.5 font-mono text-[14px] font-medium text-text">
                        {project.badge}
                      </span>
                    )}

                    <p className="text-[15px] text-muted leading-relaxed">
                      {project.oneLiner}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[6px] border border-border bg-bg/90 px-2.5 py-0.5 font-mono text-[14px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[14px]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="group calm-link inline-flex items-center gap-1 font-medium text-text"
                      >
                        <span>Case study</span>
                        <ArrowRightIcon className="w-3.5 h-3.5 arrow-shift" />
                      </Link>

                      <div className="flex items-center gap-4">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group calm-link inline-flex items-center gap-1 font-medium text-muted hover:text-text"
                        >
                          <span>Live</span>
                          <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
                        </a>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Source code for ${project.name}`}
                          className="group calm-link inline-flex items-center gap-1 font-medium text-muted hover:text-text"
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 3. Currently Building (zero links inside #building; fainter grid + Ship it mint ripple) */}
      <Reveal>
        <section id="building" aria-labelledby="building-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="building-heading" title="Currently Building" />

          <div className="relative overflow-hidden glass-card p-6 sm:p-8 min-w-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
            >
              <FlickeringGrid
                maxAlpha={0.18}
                mintRatio={0.05}
                fadeBottom={false}
                rippleTrigger={rippleTrigger}
              />
            </div>

            <div className="relative z-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-[22px] md:text-[24px] font-normal text-text">
                  {currentlyBuilding.name}
                </h3>
                <span className="rounded-[6px] border border-border-hover bg-surface-2 px-2.5 py-1 font-mono text-[14px] font-medium text-text">
                  {currentlyBuilding.badge}
                </span>
              </div>

              <LoopFlow
                subline={currentlyBuilding.subline}
                onShipLit={handleShipLit}
              />
            </div>
          </div>
        </section>
      </Reveal>

      {/* 4. How I Work */}
      <Reveal>
        <section id="approach" aria-labelledby="approach-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="approach-heading" title="How I Work" />
          <ScrollEditorialBand />
        </section>
      </Reveal>

      {/* 5. Experience */}
      <Reveal>
        <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="experience-heading" title="Experience" />

          <div className="divide-y divide-border border-y border-border">
            {experienceData.map((entry) => (
              <article
                key={`${entry.role}-${entry.company}`}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:gap-6 min-w-0"
              >
                <div className="md:col-span-5 space-y-1 min-w-0">
                  <h3 className="text-[17px] font-semibold text-text leading-snug">
                    {entry.role}
                  </h3>
                  <p className="text-[16px] text-text/90 font-medium leading-snug">
                    {entry.company}
                    {entry.location ? `, ${entry.location}` : ""}
                  </p>
                  <span className="block font-mono text-[14px] text-faint pt-0.5">
                    {entry.period}
                  </span>
                </div>

                <div className="md:col-span-7 space-y-3 min-w-0">
                  {entry.paragraphs && entry.paragraphs.length > 0 ? (
                    <div className="space-y-2.5 text-[15.5px] text-muted leading-relaxed">
                      {entry.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}

                  {entry.points && entry.points.length > 0 ? (
                    <ul className="space-y-2 text-[15.5px] text-muted leading-relaxed">
                      {entry.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="text-faint select-none" aria-hidden="true">
                            –
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {entry.links && entry.links.length > 0 && (
                    <div className="flex flex-wrap items-center gap-5 pt-1 text-[14px]">
                      {entry.links.map((link) =>
                        link.external ? (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group calm-link inline-flex items-center gap-1 font-medium text-text"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
                          </a>
                        ) : (
                          <Link
                            key={link.href}
                            to={link.href}
                            className="group calm-link inline-flex items-center gap-1 font-medium text-text"
                          >
                            <span>{link.label}</span>
                            <ArrowRightIcon className="w-3.5 h-3.5 arrow-shift" />
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 6. Skills (clean rounded icon+label pill grid) */}
      <Reveal>
        <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="skills-heading" title="Skills" />
          <SkillPills />
        </section>
      </Reveal>

      {/* 7. Academics */}
      <Reveal>
        <section id="academics" aria-labelledby="academics-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="academics-heading" title="Academics" />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="glass-card p-6 space-y-2.5 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[18px] font-semibold text-text">
                  {educationInfo.degree}
                </h3>
                <span className="font-mono text-[14px] text-faint">
                  {educationInfo.period}
                </span>
              </div>
              <p className="text-[15.5px] text-text/90 font-medium">{educationInfo.honors}</p>
              <p className="text-[15px] text-muted">{educationInfo.school}</p>
              <div className="flex flex-wrap gap-2 pt-2 font-mono text-[14px]">
                <span className="rounded-[6px] border border-border bg-bg px-2.5 py-1 text-text">
                  CGPA: {educationInfo.cgpa}
                </span>
                <span className="rounded-[6px] border border-border bg-bg px-2.5 py-1 text-muted">
                  SGPA: {educationInfo.sgpa}
                </span>
              </div>
            </div>

            <div className="glass-card p-6 flex flex-col justify-between gap-4 min-w-0">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[18px] font-semibold text-text">
                    {certificationInfo.title}
                  </h3>
                  <span className="font-mono text-[14px] text-faint">
                    {certificationInfo.period}
                  </span>
                </div>
                <p className="text-[15px] text-muted">{certificationInfo.issuer}</p>
              </div>
              <div>
                <a
                  href={certificationInfo.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group calm-link inline-flex items-center gap-1 text-[14px] font-medium text-text"
                >
                  <span>Verify credential</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 8. Contact */}
      <Reveal>
        <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 space-y-5">
          <SectionHeading id="contact-heading" title="Contact" />

          <div className="glass-card p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <p className="font-serif text-[28px] md:text-[34px] font-normal leading-tight text-text">
                Hiring for applied AI or full-stack?{" "}
                <em className="italic bw-gradient-text">Let&apos;s talk.</em>
              </p>
              <p className="text-[15px] font-medium text-text">
                {siteProfile.contactStatusLine}
              </p>
              <p className="max-w-[58ch] text-[15.5px] text-muted leading-relaxed">
                {currentFocusText}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-[14px]">
              <a
                href={`mailto:${siteProfile.email}`}
                className="group interactive-control inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-accent px-4 py-2 text-[14px] font-medium text-on-accent hover:opacity-90"
              >
                <span className="break-all">{siteProfile.email}</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
              </a>
              <a
                href={siteProfile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group interactive-control inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-border bg-surface-2 px-4 py-2 text-[14px] font-medium text-text hover:border-border-hover"
              >
                <span>Resume</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 text-muted arrow-shift" />
              </a>
              <a
                href={siteProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group calm-link inline-flex items-center gap-1 text-muted hover:text-text"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
              </a>
              <a
                href={siteProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group calm-link inline-flex items-center gap-1 text-muted hover:text-text"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
              </a>
              <a
                href={siteProfile.x}
                target="_blank"
                rel="noopener noreferrer"
                className="group calm-link inline-flex items-center gap-1 text-muted hover:text-text"
              >
                <span>X</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
              </a>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
