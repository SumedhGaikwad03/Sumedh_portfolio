import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

interface CopyEmailButtonProps {
  email: string;
  label?: string;
  variant?: "pill" | "inline";
}

export default function CopyEmailButton({
  email,
  label = "Copy email",
  variant = "pill",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    let success = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const input = document.createElement("input");
        input.value = email;
        input.setAttribute("readonly", "true");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        success = document.execCommand("copy");
        document.body.removeChild(input);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const buttonClass =
    variant === "inline"
      ? "editorial-link inline-flex items-center gap-1.5 font-mono text-[13px] font-medium text-accent cursor-pointer bg-transparent p-0"
      : "interactive-control inline-flex items-center gap-2 rounded-[6px] border border-border bg-surface px-3.5 py-2 text-[13px] font-medium text-text hover:border-border-hover hover:bg-surface-2 cursor-pointer";

  return (
    <span className="inline-flex items-center gap-2">
      <button type="button" onClick={handleCopy} className={buttonClass}>
        {copied ? (
          <>
            <CheckIcon className="w-3.5 h-3.5 text-accent" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <CopyIcon className="w-3.5 h-3.5 text-accent" />
            <span>{label}</span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `Copied ${email} to clipboard` : ""}
      </span>
    </span>
  );
}
