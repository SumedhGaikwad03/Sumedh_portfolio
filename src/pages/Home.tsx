import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  siteProfile,
  summaryText,
  currentlyBuilding,
  projectsData,
  experienceData,
  stackGroups,
  educationInfo,
  certificationInfo,
  researchNote,
  currentFocusText,
} from "../content";
import CopyEmailButton from "../components/CopyEmailButton";
import LoopFlow from "../components/LoopFlow";
import SectionHeading from "../components/SectionHeading";
import { ArrowRightIcon, ArrowUpRightIcon } from "../components/Icons";

export default function Home() {
  useEffect(() => {
    document.title = `${siteProfile.name} — ${siteProfile.title}`;
  }, []);

  return (
    <div className="mx-auto max-w-[820px] px-5 pt-14 pb-20 md:px-8 md:pt-20 md:pb-28 space-y-16 md:space-y-24">
      {/* 1. Hero */}
      <section aria-labelledby="hero-heading" className="space-y-6">
        <div className="space-y-2">
          <h1
            id="hero-heading"
            className="font-serif text-[clamp(42px,6.4vw,60px)] font-normal leading-[1.08] tracking-[-0.02em] text-text"
          >
            Sumedh <em className="italic font-normal text-accent">Gaikwad</em>
          </h1>

          <p className="font-serif text-[20px] md:text-[23px] font-normal leading-snug text-muted">
            <em className="italic text-text">Applied AI Engineer</em>
            <span className="text-faint px-2">|</span>
            <span>Full-Stack Developer</span>
          </p>
        </div>

        <p className="max-w-[60ch] text-[16px] text-muted leading-[1.7]">
          {siteProfile.bio}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[13px] text-faint">
          <span className="inline-flex items-center gap-2 text-text">
            <span
              className="inline-block h-[7px] w-[7px] rounded-full bg-ok"
              aria-hidden="true"
            />
            <span>{siteProfile.status}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>{siteProfile.location}</span>
          <span aria-hidden="true">·</span>
          <CopyEmailButton
            email={siteProfile.email}
            label={siteProfile.email}
            variant="inline"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="/#work"
            className="group interactive-control inline-flex items-center gap-2 rounded-[6px] border border-accent bg-accent px-4 py-2 text-[13px] font-medium text-on-accent hover:bg-accent/90"
          >
            <span>View work</span>
            <ArrowRightIcon className="w-3.5 h-3.5 arrow-shift" />
          </a>

          <a
            href={siteProfile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group interactive-control inline-flex items-center gap-1.5 rounded-[6px] border border-border bg-surface px-3.5 py-2 text-[13px] font-medium text-text hover:border-border-hover hover:bg-surface-2"
          >
            <span>Resume</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 text-accent arrow-shift" />
          </a>

          <CopyEmailButton email={siteProfile.email} />
        </div>
      </section>

      {/* 2. Summary */}
      <section aria-labelledby="summary-heading" className="space-y-5">
        <SectionHeading id="summary-heading" index="01" title="Summary" />
        <p className="max-w-[60ch] font-serif text-[21px] md:text-[23px] font-normal leading-[1.55] text-text">
          {summaryText}
        </p>
      </section>

      {/* 3. Currently Building */}
      <section id="building" aria-labelledby="building-heading" className="scroll-mt-20 space-y-6">
        <SectionHeading id="building-heading" index="02" title="Currently Building" />

        <div className="rounded-[10px] border border-border bg-surface p-5 md:p-6 space-y-5 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[20px] md:text-[22px] font-semibold tracking-[-0.02em] text-text">
              {currentlyBuilding.name}
            </h3>
            <span className="rounded-[6px] border border-border bg-bg px-2.5 py-1 font-mono text-[12px] font-medium text-accent">
              {currentlyBuilding.badge}
            </span>
          </div>

          <p className="max-w-[60ch] text-[15px] text-muted leading-relaxed">
            {currentlyBuilding.description}
          </p>

          <LoopFlow
            steps={currentlyBuilding.steps}
            loopBackLabel={currentlyBuilding.loopBackLabel}
          />
        </div>
      </section>

      {/* 4. Selected Work */}
      <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 space-y-6">
        <SectionHeading id="work-heading" index="03" title="Selected Work" />

        <div className="space-y-5">
          {projectsData.map((project, idx) => (
            <article
              key={project.slug}
              className="interactive-card p-5 md:p-6 space-y-4 min-w-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <div className="flex flex-wrap items-baseline gap-3 min-w-0">
                  <span className="font-mono text-[12px] font-medium text-faint">
                    0{idx + 1}
                  </span>
                  <h3 className="text-[20px] md:text-[22px] font-semibold tracking-[-0.02em] text-text">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="hover:text-accent interactive-control"
                    >
                      {project.name}
                    </Link>
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-4 font-mono text-[13px]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group editorial-link inline-flex items-center gap-1 font-semibold text-accent"
                  >
                    <span>Case study</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 arrow-shift" />
                  </Link>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group editorial-link inline-flex items-center gap-1 font-semibold text-accent"
                  >
                    <span>Live</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group editorial-link inline-flex items-center gap-1 font-medium text-muted hover:text-accent"
                  >
                    <span>GitHub</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
                  </a>
                </div>
              </div>

              <p className="max-w-[60ch] text-[15px] md:text-[16px] text-muted leading-relaxed">
                {project.oneLiner}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[6px] border border-border bg-bg px-2.5 py-0.5 font-mono text-[12px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Experience */}
      <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-20 space-y-6">
        <SectionHeading id="experience-heading" index="04" title="Experience" />

        <div className="divide-y divide-border rounded-[10px] border border-border bg-surface">
          {experienceData.map((entry) => (
            <article
              key={`${entry.role}-${entry.company}`}
              className="p-5 md:p-6 space-y-3 min-w-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-text">
                  {entry.role},{" "}
                  <span className="font-serif italic font-normal text-[20px] text-accent">
                    {entry.company}
                  </span>
                  {entry.location && entry.company !== "Virtual2Reality"
                    ? `, ${entry.location}`
                    : ""}
                </h3>
                <span className="font-mono text-[12px] text-faint shrink-0">
                  {entry.period}
                </span>
              </div>

              <ul className="max-w-[60ch] space-y-1.5 text-[15px] text-muted">
                {entry.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="text-faint select-none" aria-hidden="true">
                      –
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {entry.links && entry.links.length > 0 && (
                <div className="flex flex-wrap items-center gap-5 pt-2 font-mono text-[13px]">
                  {entry.links.map((link) =>
                    link.external ? (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group editorial-link inline-flex items-center gap-1 font-medium text-accent"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
                      </a>
                    ) : (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="group editorial-link inline-flex items-center gap-1 font-medium text-accent"
                      >
                        <span>{link.label}</span>
                        <ArrowRightIcon className="w-3.5 h-3.5 arrow-shift" />
                      </Link>
                    )
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 6. Tech Stack */}
      <section id="stack" aria-labelledby="stack-heading" className="scroll-mt-20 space-y-6">
        <SectionHeading id="stack-heading" index="05" title="Tech Stack" />

        <dl className="rounded-[10px] border border-border bg-surface divide-y divide-border">
          {stackGroups.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-1.5 px-5 py-4 md:grid-cols-12 md:gap-4"
            >
              <dt className="font-mono text-[13px] font-medium text-faint md:col-span-3 min-w-0">
                {group.category}
              </dt>
              <dd className="text-[15px] text-text md:col-span-9 min-w-0">
                {group.items.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 7. Academics */}
      <section id="academics" aria-labelledby="academics-heading" className="scroll-mt-20 space-y-6">
        <SectionHeading id="academics-heading" index="06" title="Academics" />

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[10px] border border-border bg-surface p-5 space-y-2 min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[18px] font-semibold text-text">
                {educationInfo.degree}
              </h3>
              <span className="font-mono text-[12px] text-faint">
                {educationInfo.period}
              </span>
            </div>
            <p className="font-serif italic text-[17px] text-accent">{educationInfo.honors}</p>
            <p className="text-[15px] text-muted">{educationInfo.school}</p>
            <div className="flex flex-wrap gap-2 pt-2 font-mono text-[12px]">
              <span className="rounded-[6px] border border-border bg-bg px-2.5 py-1 text-text">
                CGPA: {educationInfo.cgpa}
              </span>
              <span className="rounded-[6px] border border-border bg-bg px-2.5 py-1 text-muted">
                SGPA: {educationInfo.sgpa}
              </span>
            </div>
          </div>

          <div className="rounded-[10px] border border-border bg-surface p-5 flex flex-col justify-between gap-4 min-w-0">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[18px] font-semibold text-text">
                  {certificationInfo.title}
                </h3>
                <span className="font-mono text-[12px] text-faint">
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
                className="group editorial-link inline-flex items-center gap-1 font-mono text-[13px] font-medium text-accent"
              >
                <span>Verify credential</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
              </a>
            </div>
          </div>
        </div>

        {/* One small line only */}
        <p className="text-[13px] text-faint flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{researchNote.label}</span>
          <a
            href={researchNote.paperUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link font-mono text-accent"
          >
            Paper
          </a>
          <a
            href={researchNote.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link font-mono text-accent"
          >
            PDF
          </a>
        </p>
      </section>

      {/* 8. Current Focus */}
      <section id="focus" aria-labelledby="focus-heading" className="scroll-mt-20 space-y-4">
        <SectionHeading id="focus-heading" index="07" title="Current Focus" />
        <p className="max-w-[60ch] font-serif text-[20px] leading-relaxed text-text">
          {currentFocusText}
        </p>
      </section>

      {/* 9. Contact */}
      <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 space-y-6">
        <SectionHeading id="contact-heading" index="08" title="Contact" />

        <div className="rounded-[10px] border border-border bg-surface p-5 md:p-6 space-y-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={`mailto:${siteProfile.email}`}
              className="min-w-0 break-all editorial-link font-mono text-[15px] font-medium text-accent"
            >
              {siteProfile.email}
            </a>
            <CopyEmailButton email={siteProfile.email} label="Copy" />
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-border font-mono text-[13px]">
            <a
              href={siteProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-muted hover:text-accent interactive-control"
            >
              <span>GitHub</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
            <a
              href={siteProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-muted hover:text-accent interactive-control"
            >
              <span>LinkedIn</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
            <a
              href={siteProfile.x}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-muted hover:text-accent interactive-control"
            >
              <span>X</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
            <a
              href={siteProfile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-muted hover:text-accent interactive-control"
            >
              <span>Resume</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
