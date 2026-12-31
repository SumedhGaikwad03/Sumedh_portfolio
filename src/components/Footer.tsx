import { siteProfile } from "../content";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-[820px] flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="signature-wordmark text-[22px] leading-none text-text">
            {siteProfile.name}
          </span>
          <p className="font-mono text-[12px] text-faint">
            © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[12px] text-muted">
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
