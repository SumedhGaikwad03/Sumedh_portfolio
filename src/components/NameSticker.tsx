import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../hooks/useScrollProgress";

export default function NameSticker() {
  const reduced = prefersReducedMotion();
  const [revealed, setRevealed] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setRevealed(true);
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      setRevealed(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <div className="flex justify-start lg:justify-end">
      <div
        aria-label="Sumedh Gaikwad — From Pune, currently in Noida"
        className={`name-sticker group relative inline-block select-none overflow-hidden rounded-[16px] px-5 py-4 sm:px-7 sm:py-6 ${
          reduced ? "name-sticker-still" : ""
        }`}
      >
        {/* Soft hover sheen */}
        <span aria-hidden="true" className="sticker-sheen pointer-events-none" />

        <div className="relative z-10 flex flex-col items-start">
          {/* Two-line signature with left-to-right clip reveal on initial load */}
          <div
            className={`signature-reveal ${
              revealed ? "signature-reveal-done" : ""
            }`}
          >
            <span className="signature-wordmark block text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.02] font-normal text-[#FAFAFA] pr-2">
              Sumedh
            </span>
            <span className="signature-wordmark block text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.02] font-normal text-[#FAFAFA] pl-3 sm:pl-4 pr-2">
              Gaikwad
            </span>
          </div>

          {/* Hand-drawn underline SVG drawing left-to-right */}
          <svg
            viewBox="0 0 210 14"
            fill="none"
            aria-hidden="true"
            className="mt-1.5 h-3 w-[164px] sm:w-[205px] lg:w-[228px] overflow-visible"
          >
            <path
              d="M3 8.5C52 3.2 134 2.4 206 7.5"
              stroke="rgba(255, 255, 255, 0.85)"
              strokeWidth="2.1"
              strokeLinecap="round"
              className={`underline-draw ${
                revealed ? "underline-draw-done" : ""
              }`}
            />
          </svg>

          <p className="mt-3 font-sans text-[13.5px] sm:text-[14px] font-medium tracking-[0.01em] text-[#D4D4D8]">
            From Pune · currently in Noida
          </p>
        </div>
      </div>
    </div>
  );
}
