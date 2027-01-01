import { siteProfile } from "../content";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-bg/90">
      <div className="mx-auto flex max-w-[1140px] flex-col gap-4 px-5 pt-8 pb-28 sm:flex-row sm:items-center sm:justify-between sm:px-8 md:pb-32">
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-serif text-[20px] font-normal text-text">
            {siteProfile.name}
          </span>
          <span className="font-mono text-[14px] text-faint">
            © {new Date().getFullYear()}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[14px] text-muted">
          <a
            href={siteProfile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent interactive-control"
          >
            GitHub
          </a>
          <a
            href={siteProfile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent interactive-control"
          >
            LinkedIn
          </a>
          <a
            href={siteProfile.x}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent interactive-control"
          >
            X
          </a>
          <a
            href={`mailto:${siteProfile.email}`}
            className="hover:text-accent interactive-control"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
