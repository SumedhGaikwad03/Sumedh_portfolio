import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  siteProfile,
  engineeringPrinciples,
  currentlyBuilding,
  projectsData,
  experienceData,
  educationInfo,
  certificationInfo,
  researchNote,
  currentFocusText,
} from "../content";
import CopyEmailButton from "../components/CopyEmailButton";
import LoopFlow from "../components/LoopFlow";
import ScrollEditorialBand from "../components/ScrollEditorialBand";
import SectionHeading from "../components/SectionHeading";
import SkillPills from "../components/SkillPills";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "../components/Icons";

export default function Home() {
  useEffect(() => {
    document.title = `${siteProfile.name} — ${siteProfile.title}`;
  }, []);

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="dot-matrix-top pointer-events-none absolute inset-x-0 top-0 h-28"
      />

      <div className="relative mx-auto max-w-[820px] px-5 pt-14 pb-28 md:px-8 md:pt-20 md:pb-32 space-y-20 md:space-y-24">
        {/* 1. Hero — compact first-principles intro, no dot beside OPEN_TO_WORK */}
        <section aria-labelledby="hero-heading" className="space-y-6">
          <div className="space-y-3">
            <h1
              id="hero-heading"
              className="font-serif text-[clamp(38px,6vw,56px)] font-normal leading-[1.08] tracking-[-0.025em] text-text"
            >
              I build from{" "}
              <em className="italic font-normal text-accent">first principles</em>,
              <br className="hidden sm:inline" /> front to back.
            </h1>

            <p className="text-[17px] md:text-[18px] font-medium text-muted">
              <span className="text-text">Applied AI Engineer</span>
              <span className="text-faint px-2">|</span>
              <span>Full-Stack Developer</span>
            </p>
          </div>

          <p className="max-w-[58ch] text-[16.5px] md:text-[17.5px] text-muted leading-[1.75]">
            {siteProfile.bio}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[13px] text-faint">
            <span className="rounded-[5px] border border-accent/35 bg-accent/10 px-2 py-0.5 font-medium text-accent">
              {siteProfile.status}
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
              className="group interactive-control inline-flex items-center gap-2 rounded-[8px] bg-accent px-4 py-2 text-[13.5px] font-medium text-on-accent hover:opacity-90"
            >
              <span>View work</span>
              <ArrowRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>

            <a
              href={siteProfile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group interactive-control inline-flex items-center gap-1.5 rounded-[8px] border border-border bg-surface px-3.5 py-2 text-[13.5px] font-medium text-text hover:border-border-hover hover:bg-surface-2"
            >
              <span>Resume</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 text-accent arrow-shift" />
            </a>

            <CopyEmailButton email={siteProfile.email} />
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-1 font-mono text-[13px] text-muted">
            <a
              href={siteProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group calm-link inline-flex items-center gap-1 hover:text-accent"
            >
              <span>GitHub</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
            <a
              href={siteProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group calm-link inline-flex items-center gap-1 hover:text-accent"
            >
              <span>LinkedIn</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
            <a
              href={siteProfile.x}
              target="_blank"
              rel="noopener noreferrer"
              className="group calm-link inline-flex items-center gap-1 hover:text-accent"
            >
              <span>X</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
          </div>
        </section>

        {/* 2. Engineering Principles (synced with SumedhGaikwad03 README) */}
        <section aria-labelledby="principles-heading" className="space-y-6">
          <SectionHeading id="principles-heading" title="Engineering Principles" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 border-y border-border py-6">
            {engineeringPrinciples.map((item) => (
              <div key={item.title} className="space-y-1 min-w-0">
                <h3 className="font-mono text-[13.5px] font-medium text-accent">
                  {item.title}
                </h3>
                <p className="text-[15px] text-muted leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Currently Building (open layout, zero links inside #building) */}
        <section id="building" aria-labelledby="building-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="building-heading" title="Currently Building" />

          <div className="space-y-5 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[20px] md:text-[22px] font-semibold tracking-[-0.02em] text-text">
                {currentlyBuilding.name}
              </h3>
              <span className="rounded-[6px] border border-accent/35 bg-accent/10 px-2.5 py-1 font-mono text-[12px] font-medium text-accent">
                {currentlyBuilding.badge}
              </span>
            </div>

            <p className="max-w-[60ch] text-[16px] text-muted leading-relaxed">
              {currentlyBuilding.description}
            </p>

            <LoopFlow
              steps={currentlyBuilding.steps}
              loopBackLabel={currentlyBuilding.loopBackLabel}
            />
          </div>
        </section>

        {/* 4. One Long Interactive Section: Reason -> Architect -> Build */}
        <ScrollEditorialBand />

        {/* 5. Selected Work — GitHub Cards with Real Build Screenshots */}
        <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="work-heading" title="Selected Work" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projectsData.map((project, idx) => (
              <article
                key={project.slug}
                className={`group interactive-card overflow-hidden flex flex-col min-w-0 ${
                  idx === 2 ? "md:col-span-2 md:grid md:grid-cols-12" : ""
                }`}
              >
                {/* Screenshot preview + floating GitHub Source badge */}
                <div
                  className={`relative overflow-hidden border-b border-border bg-bg ${
                    idx === 2
                      ? "h-52 md:h-auto md:col-span-6 md:border-b-0 md:border-r"
                      : "h-48 sm:h-52"
                  }`}
                >
                  <img
                    src={project.imageUrl}
                    alt={`${project.name} interface preview`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20"
                  />

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub source for ${project.name}`}
                    className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#090B0A]/90 backdrop-blur-sm border border-white/15 px-3 py-1 font-mono text-[12px] font-medium text-white hover:border-accent transition-colors"
                  >
                    <GitHubIcon className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                </div>

                {/* Minimal project info + tech stack */}
                <div
                  className={`p-5 flex-1 flex flex-col justify-between gap-4 min-w-0 ${
                    idx === 2 ? "md:col-span-6" : ""
                  }`}
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-text truncate">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="hover:text-accent interactive-control"
                        >
                          {project.name}
                        </Link>
                      </h3>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live site for ${project.name}`}
                        className="text-muted hover:text-accent interactive-control shrink-0"
                      >
                        <ArrowUpRightIcon className="w-4 h-4 arrow-shift" />
                      </a>
                    </div>

                    <p className="text-[14.5px] text-muted leading-relaxed">
                      {project.oneLiner}
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[6px] border border-border bg-bg px-2.5 py-0.5 font-mono text-[12px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-2 border-t border-border font-mono text-[12.5px]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="group calm-link inline-flex items-center gap-1 font-medium text-accent"
                      >
                        <span>Case study</span>
                        <ArrowRightIcon className="w-3.5 h-3.5 arrow-shift" />
                      </Link>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group calm-link inline-flex items-center gap-1 font-medium text-muted hover:text-text"
                      >
                        <span>Live</span>
                        <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 6. Experience */}
        <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="experience-heading" title="Experience" />

          <div className="divide-y divide-border border-y border-border">
            {experienceData.map((entry) => (
              <article
                key={`${entry.role}-${entry.company}`}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:gap-6 min-w-0"
              >
                <div className="md:col-span-5 space-y-1 min-w-0">
                  <h3 className="text-[17px] font-semibold text-text leading-snug">
                    {entry.role}
                  </h3>
                  <p className="text-[16px] text-accent font-medium leading-snug">
                    {entry.company}
                    {entry.location && entry.company !== "Virtual2Reality"
                      ? `, ${entry.location}`
                      : ""}
                  </p>
                  <span className="block font-mono text-[12.5px] text-faint pt-0.5">
                    {entry.period}
                  </span>
                </div>

                <div className="md:col-span-7 space-y-3 min-w-0">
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

                  {entry.links && entry.links.length > 0 && (
                    <div className="flex flex-wrap items-center gap-5 pt-1 font-mono text-[13px]">
                      {entry.links.map((link) =>
                        link.external ? (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group calm-link inline-flex items-center gap-1 font-medium text-accent"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
                          </a>
                        ) : (
                          <Link
                            key={link.href}
                            to={link.href}
                            className="group calm-link inline-flex items-center gap-1 font-medium text-accent"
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

        {/* 7. Skills */}
        <section id="stack" aria-labelledby="stack-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="stack-heading" title="Skills" />
          <SkillPills />
        </section>

        {/* 8. Academics */}
        <section id="academics" aria-labelledby="academics-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="academics-heading" title="Academics" />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[12px] border border-border bg-surface p-5 space-y-2 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[18px] font-semibold text-text">
                  {educationInfo.degree}
                </h3>
                <span className="font-mono text-[12px] text-faint">
                  {educationInfo.period}
                </span>
              </div>
              <p className="text-[15.5px] text-accent font-medium">{educationInfo.honors}</p>
              <p className="text-[15px] text-muted">{educationInfo.school}</p>
              <div className="flex flex-wrap gap-2 pt-2 font-mono text-[12.5px]">
                <span className="rounded-[6px] border border-border bg-bg px-2.5 py-1 text-text">
                  CGPA: {educationInfo.cgpa}
                </span>
                <span className="rounded-[6px] border border-border bg-bg px-2.5 py-1 text-muted">
                  SGPA: {educationInfo.sgpa}
                </span>
              </div>
            </div>

            <div className="rounded-[12px] border border-border bg-surface p-5 flex flex-col justify-between gap-4 min-w-0">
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
                  className="group calm-link inline-flex items-center gap-1 font-mono text-[13px] font-medium text-accent"
                >
                  <span>Verify credential</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
                </a>
              </div>
            </div>
          </div>

          <p className="text-[14px] text-faint flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{researchNote.label}</span>
            <a
              href={researchNote.paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="calm-link font-mono text-accent"
            >
              Paper
            </a>
            <a
              href={researchNote.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="calm-link font-mono text-accent"
            >
              PDF
            </a>
          </p>
        </section>

        {/* 9. Current Focus */}
        <section id="focus" aria-labelledby="focus-heading" className="scroll-mt-20 space-y-4">
          <SectionHeading id="focus-heading" title="Current Focus" />
          <p className="max-w-[60ch] text-[18px] text-text leading-relaxed">
            {currentFocusText}
          </p>
        </section>

        {/* 10. Contact */}
        <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 space-y-6">
          <SectionHeading id="contact-heading" title="Contact" />

          <div className="space-y-4">
            <p className="font-serif text-[30px] md:text-[36px] font-normal leading-tight text-text">
              Let&apos;s build something <em className="italic text-accent">meaningful.</em>
            </p>
            <p className="max-w-[54ch] text-[16px] text-muted leading-relaxed">
              Open to Applied AI and Full-Stack Engineering roles in {siteProfile.location} or remote.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${siteProfile.email}`}
              className="group interactive-control inline-flex items-center gap-2 rounded-[8px] bg-accent px-4 py-2 text-[13.5px] font-medium text-on-accent hover:opacity-90"
            >
              <span className="break-all">{siteProfile.email}</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
            <CopyEmailButton email={siteProfile.email} label="Copy" />
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 font-mono text-[13px]">
            <a
              href={siteProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group calm-link inline-flex items-center gap-1 text-muted hover:text-accent"
            >
              <span>GitHub</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
            <a
              href={siteProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group calm-link inline-flex items-center gap-1 text-muted hover:text-accent"
            >
              <span>LinkedIn</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
            <a
              href={siteProfile.x}
              target="_blank"
              rel="noopener noreferrer"
              className="group calm-link inline-flex items-center gap-1 text-muted hover:text-accent"
            >
              <span>X</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
            <a
              href={siteProfile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group calm-link inline-flex items-center gap-1 text-muted hover:text-accent"
            >
              <span>Resume</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
