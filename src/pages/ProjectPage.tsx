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
    <article className="mx-auto max-w-[820px] px-5 pt-12 pb-20 md:px-8 md:pt-16 md:pb-24 space-y-12 md:space-y-16">
      {/* Back link + Header */}
      <header className="space-y-6">
        <Link
          to="/#work"
          className="group inline-flex items-center gap-1.5 font-mono text-[13px] text-muted hover:text-accent interactive-control"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          <span>Back to work</span>
        </Link>

        <div className="space-y-3">
          <h1 className="font-serif text-[36px] md:text-[44px] font-normal leading-[1.12] tracking-[-0.02em] text-text">
            {project.name}
          </h1>
          <p className="max-w-[60ch] text-[17px] md:text-[18px] font-normal text-muted leading-relaxed">
            {project.oneLiner}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-[6px] border border-border bg-surface px-2.5 py-1 font-mono text-[12px] text-muted"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[13px]">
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
            className="group editorial-link inline-flex items-center gap-1 font-medium text-text hover:text-accent"
          >
            <span>GitHub</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 arrow-shift" />
          </a>
        </div>

        <div className="h-px w-full bg-border" />
      </header>

      {/* Problem */}
      <section aria-labelledby="problem-heading" className="space-y-4">
        <SectionHeading id="problem-heading" index="01" title="Problem" />
        <p className="max-w-[60ch] text-[16px] text-text leading-relaxed">
          {project.problem}
        </p>
      </section>

      {/* Architecture Diagram */}
      <section aria-labelledby="architecture-heading" className="space-y-5">
        <SectionHeading id="architecture-heading" index="02" title="Architecture" />
        <ArchitectureDiagram diagram={project.diagram} />
      </section>

      {/* Key Engineering Points & Deployment */}
      <section aria-labelledby="implementation-heading" className="space-y-5">
        <SectionHeading id="implementation-heading" index="03" title="Implementation" />

        <div className="rounded-[10px] border border-border bg-surface p-5 md:p-6 space-y-4">
          <ul className="max-w-[60ch] space-y-2 text-[15px] text-muted">
            {project.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                <span className="text-faint select-none" aria-hidden="true">
                  –
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {(project.deployment || project.hostingSummary) && (
            <div className="border-t border-border pt-4 space-y-1">
              <span className="block font-mono text-[12px] font-medium text-faint">
                Deployment
              </span>
              <p className="max-w-[60ch] text-[15px] text-text leading-relaxed">
                {project.deployment ?? project.hostingSummary}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Engineering Decisions */}
      <section aria-labelledby="decisions-heading" className="space-y-5">
        <SectionHeading id="decisions-heading" index="04" title="Key Decisions" />

        <div className="grid gap-4 md:grid-cols-3">
          {project.decisions.map((decision) => (
            <div
              key={decision.title}
              className="rounded-[10px] border border-border bg-surface p-5 space-y-3 min-w-0"
            >
              <h3 className="text-[15px] font-semibold text-text">
                {decision.title}
              </h3>
              <p className="text-[13px] text-muted leading-relaxed">
                {decision.detail}
              </p>
              <p className="text-[12px] text-faint border-t border-border pt-2.5 leading-relaxed">
                Tradeoff: {decision.tradeoff}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Links + Next Project */}
      <footer className="border-t border-border pt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-5 font-mono text-[13px]">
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

        <Link
          to={`/projects/${nextProject.slug}`}
          className="group interactive-card inline-flex items-center justify-between gap-4 px-4 py-3 min-w-0"
        >
          <div className="min-w-0">
            <span className="block font-mono text-[12px] text-faint">
              Next project
            </span>
            <span className="block text-[15px] font-medium text-text truncate">
              {nextProject.name}
            </span>
          </div>
          <ArrowRightIcon className="w-4 h-4 text-accent shrink-0 arrow-shift" />
        </Link>
      </footer>
    </article>
  );
}
