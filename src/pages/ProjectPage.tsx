import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { projectsData, siteProfile } from "../content";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import SectionHeading from "../components/SectionHeading";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "../components/Icons";
import NotFound from "./NotFound";

export default function ProjectPage() {
  const { slug } = useParams();
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projectsData[projectIndex] : undefined;

  useEffect(() => {
    if (!project) return;
    document.title = `${project.name} — ${siteProfile.name}`;
    return () => {
      document.title = `${siteProfile.name} — ${siteProfile.title}`;
    };
  }, [project]);

  if (!project) {
    return <NotFound />;
  }

  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  return (
    <article className="mx-auto max-w-[1140px] px-5 pt-10 pb-28 sm:px-8 md:pt-14 md:pb-32 space-y-12">
      {/* Back link + Header */}
      <header className="space-y-6">
        <Link
          to="/#work"
          className="group inline-flex items-center gap-1.5 font-mono text-[13.5px] text-muted hover:text-accent interactive-control"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          <span>Back to work</span>
        </Link>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-serif text-[36px] md:text-[46px] font-normal leading-[1.1] tracking-[-0.02em] text-text">
              {project.name}
            </h1>
            {project.badge && (
              <span className="inline-flex items-center rounded-[6px] border border-border-hover bg-surface-2 px-2.5 py-1 font-mono text-[14px] font-medium text-text">
                {project.badge}
              </span>
            )}
          </div>
          <p className="max-w-[60ch] text-[17px] md:text-[18px] text-muted leading-relaxed">
            {project.oneLiner}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-[6px] border border-border bg-surface px-2.5 py-1 font-mono text-[14px] text-muted"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[14px]">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group calm-link inline-flex items-center gap-1 font-medium text-accent"
          >
            <span>Live</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group calm-link inline-flex items-center gap-1 font-medium text-text"
          >
            <span>GitHub</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
          </a>
        </div>

        {/* Real project build preview */}
        <div className="overflow-hidden rounded-[12px] border border-border bg-surface">
          <img
            src={project.imageUrl}
            alt={`${project.name} live interface`}
            className="w-full max-h-[420px] object-cover object-top"
          />
        </div>
      </header>

      {/* Problem */}
      <section aria-labelledby="problem-heading" className="space-y-4">
        <SectionHeading id="problem-heading" title="Problem" />
        <p className="max-w-[62ch] text-[16.5px] md:text-[17px] text-muted leading-[1.78]">
          {project.problem}
        </p>
      </section>

      {/* Architecture Diagram */}
      <section aria-labelledby="architecture-heading" className="space-y-5">
        <SectionHeading id="architecture-heading" title="Architecture" />
        <ArchitectureDiagram diagram={project.diagram} />
      </section>

      {/* Highlights & Deployment */}
      <section aria-labelledby="implementation-heading" className="space-y-5">
        <SectionHeading id="implementation-heading" title="Implementation" />

        <div className="glass-card p-6 space-y-5">
          <ul className="max-w-[66ch] space-y-2.5 text-[16px] text-muted leading-relaxed">
            {project.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="text-faint select-none" aria-hidden="true">
                  –
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {(project.deployment || project.hostingSummary) && (
            <div className="border-t border-border pt-4 space-y-1">
              <span className="block text-[14px] font-medium text-text">
                Deployment
              </span>
              <p className="max-w-[66ch] text-[15.5px] text-muted leading-relaxed">
                {project.deployment ?? project.hostingSummary}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Key Decisions */}
      <section aria-labelledby="decisions-heading" className="space-y-5">
        <SectionHeading id="decisions-heading" title="Key Decisions" />

        <div
          className={`grid gap-4 ${
            project.decisions.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"
          }`}
        >
          {project.decisions.map((decision) => (
            <div
              key={decision.title}
              className="glass-card p-5 space-y-2.5 min-w-0"
            >
              <h3 className="text-[17px] font-semibold text-text leading-snug">
                {decision.title}
              </h3>
              <p className="text-[15px] text-muted leading-relaxed">
                {decision.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Links + Next Project */}
      <footer className="border-t border-border pt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-5 font-mono text-[13.5px]">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group calm-link inline-flex items-center gap-1 font-medium text-accent"
          >
            <span>Live</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group calm-link inline-flex items-center gap-1 font-medium text-muted hover:text-accent"
          >
            <span>GitHub</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
          </a>
        </div>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="group interactive-card inline-flex items-center justify-between gap-4 px-5 py-3.5 min-w-0"
        >
          <div className="min-w-0">
            <span className="block font-mono text-[12px] text-faint">
              Next project
            </span>
            <span className="block text-[15px] font-semibold text-text truncate">
              {nextProject.name}
            </span>
          </div>
          <ArrowRightIcon className="w-4 h-4 text-accent shrink-0 arrow-shift" />
        </Link>
      </footer>
    </article>
  );
}
