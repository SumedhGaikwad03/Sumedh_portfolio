import { useEffect } from "react";
import { Link } from "react-router-dom";
import { siteProfile } from "../content";
import { ArrowLeftIcon } from "../components/Icons";

export default function NotFound() {
  useEffect(() => {
    document.title = `Page not found — ${siteProfile.name}`;
  }, []);

  return (
    <div className="mx-auto max-w-[1140px] px-5 pt-24 pb-32 sm:px-8 space-y-5">
      <p className="font-mono text-[13px] text-faint">404</p>
      <h1 className="font-serif text-[36px] md:text-[42px] font-normal tracking-[-0.02em] text-text">
        Page not found
      </h1>
      <p className="max-w-[56ch] text-[16.5px] text-muted leading-relaxed">
        That route doesn&apos;t exist. Head back home to look through my selected work and experience.
      </p>
      <div>
        <Link
          to="/"
          className="group inline-flex items-center gap-2 rounded-[8px] border border-border bg-surface px-4 py-2 font-mono text-[13.5px] font-medium text-accent hover:border-border-hover hover:bg-surface-2 interactive-control"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back home</span>
        </Link>
      </div>
    </div>
  );
}
