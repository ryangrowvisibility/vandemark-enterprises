"use client";

import { useState } from "react";

const items = [
  {
    q: "Are you licensed and bonded?",
    a: "Yes. Vandemark Enterprises has held an active California Contractors State License Board (CSLB) license for Painting and Decorating for the full life of the business. Our BuildZoom score is 95, which places us in the top 22% of California licensed contractors. The license number is available on request when we quote your job — always ask any painter for it in writing.",
  },
  {
    q: "Do you still hang wallpaper?",
    a: "We do — and it's part of why we're still in business fifty years later. Paperhanging is a fading craft, and most Sacramento paint crews will send you elsewhere for it. We install traditional papers, grasscloth, murals, and modern vinyl and non-woven wall coverings. If the wall needs skim-coat prep or old paper stripped first, we handle that in-house too.",
  },
  {
    q: "Interior, exterior, or both?",
    a: "Both, and commercial too. Our routine work is interior repaints for Sacramento homeowners, exterior repaints in Elk Grove, Roseville, and the greater Sac region, and commercial repaints for property managers. Wall covering is a specialty layered on top of all of that.",
  },
  {
    q: "How do you quote a job?",
    a: "We walk the space with you and write a fixed quote — no hourly guesses, no vague ranges. The estimate lists surface prep, primer coats, finish coats, product spec (brand + line + sheen), and the crew days. If we hit something during prep that changes scope — bad drywall, dry rot, hidden lead paint on a 1974-era exterior — we stop and get your approval before we bill for it.",
  },
  {
    q: "What areas do you cover?",
    a: "The greater Sacramento region: Sacramento, Elk Grove, Roseville, Rocklin, Folsom, Citrus Heights, Rancho Cordova, Carmichael, Fair Oaks, West Sacramento, Natomas, and out to Davis. If your project is farther afield, call — we'll tell you honestly whether we're the right crew for it.",
  },
  {
    q: "Why the fifty-year tenure claim?",
    a: "Ethel Ann Vandemark and Keith Robert Dyer have been paperhanging and painting Sacramento houses since the mid-1970s. There is nothing romantic about it — half a century of walking off the same jobs on time, using the paint we said we'd use, calling the customer back when they call. That is the entire brand.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-b rule">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="border-b rule last:border-b-0">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full text-left flex items-start gap-6 md:gap-10 py-6 md:py-8 group"
            >
              <span className="font-mono text-[11px] pt-2 text-[var(--gray)] tabular-nums">
                Q · {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 font-display font-bold text-xl md:text-2xl leading-snug text-[var(--ink)]">
                {it.q}
              </span>
              <span
                className={`shrink-0 mt-1 w-9 h-9 rounded-full border rule flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isOpen ? "bg-[var(--ink)] text-[color:var(--paper)] rotate-45" : "bg-transparent text-[var(--ink)]"
                }`}
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <div
              className={`grid transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isOpen ? "grid-rows-[1fr] opacity-100 pb-8" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="ml-0 md:ml-24 max-w-2xl text-[var(--ink-soft)] leading-relaxed text-[15px] md:text-base">
                  {it.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
