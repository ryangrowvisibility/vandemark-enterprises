"use client";

import { useState } from "react";

export default function PhoneCard() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText("9163814643");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* no-op */
    }
  };

  return (
    <div className="group relative rounded-[2rem] p-2 bg-[var(--ink)]/5 border rule">
      <a
        href="tel:+19163814643"
        onClick={(e) => {
          e.stopPropagation();
        }}
        className="block rounded-[calc(2rem-0.375rem)] bg-[var(--ink)] text-[color:var(--paper)] px-6 py-10 md:px-10 md:py-14 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[0.995] active:scale-[0.985]"
      >
        <div className="flex items-center gap-3 text-[11px] small-caps text-[color:var(--paper)]/60">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--red)] cursor-blink" />
          <span>Answering now · Mon–Fri</span>
        </div>
        <div className="mt-6 font-display font-black text-5xl md:text-7xl tracking-tight leading-none">
          (916) <br className="md:hidden" />
          <span className="text-[var(--red)]">381</span>·4643
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-[13px] font-mono text-[color:var(--paper)]/70">
          <button
            onClick={(e) => {
              e.preventDefault();
              copy();
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 hover:bg-white/10 transition-colors duration-300"
          >
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 4H6a2 2 0 0 0-2 2v10" />
            </svg>
            {copied ? "Copied" : "Copy"}
          </button>
          <span>Ethel or Keith picks up.</span>
        </div>
      </a>
    </div>
  );
}
