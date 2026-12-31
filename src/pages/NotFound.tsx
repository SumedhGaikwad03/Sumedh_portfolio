import { useEffect } from "react";
import { Link } from "react-router-dom";
import { siteProfile } from "../content";
import { ArrowLeftIcon } from "../components/Icons";

export default function NotFound() {
  useEffect(() => {
    document.title = `Page not found — ${siteProfile.name}`;
  }, []);

  return (
    <div className="mx-auto max-w-[820px] px-5 py-24 md:px-8 space-y-5">
      <p className="font-mono text-[12px] text-faint">404</p>
      <h1 className="font-serif text-[36px] font-normal tracking-[-0.02em] text-text">
        Page not found
      </h1>
      <p className="max-w-[60ch] text-[15px] text-muted">
        The route you requested does not exist. Return to the home page to view selected work and experience.
      </p>
      <div>
        <Link
          to="/"
          className="group inline-flex items-center gap-2 rounded-[6px] border border-border bg-surface px-3.5 py-2 font-mono text-[13px] font-medium text-accent hover:border-border-hover hover:bg-surface-2 interactive-control"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          <span>Back home</span>
        </Link>
      </div>
    </div>
  );
}
