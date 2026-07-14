"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "The Work", href: "#work" },
  { label: "The People", href: "#people" },
  { label: "The Process", href: "#process" },
  { label: "Questions", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
        <div className="mx-auto max-w-6xl px-4 pt-4 md:pt-6">
          <div
            className={`pointer-events-auto flex items-center justify-between gap-4 rounded-full border border-[var(--hairline)] px-4 py-2 md:px-5 md:py-2.5 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              scrolled ? "bg-[color:var(--paper)]/95 backdrop-blur-md shadow-[0_1px_0_rgba(15,14,12,0.06)]" : "bg-[color:var(--paper)]/80 backdrop-blur"
            }`}
          >
            <a href="#top" className="flex items-center gap-2 group">
              <span className="w-6 h-6 rounded-full bg-[var(--ink)] flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:rotate-45">
                <span className="w-2 h-2 rounded-full bg-[var(--red)]" />
              </span>
              <span className="font-display font-black text-sm tracking-tight">
                Vandemark<span className="text-[var(--red)]">.</span>
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-1 text-[13px]">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="px-3 py-1.5 rounded-full text-[var(--ink-soft)] hover:text-[var(--ink)] hover:bg-[var(--ink)]/5 transition-all duration-300"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <a
              href="tel:+19163814643"
              className="hidden md:inline-flex group items-center gap-2 rounded-full bg-[var(--ink)] text-[color:var(--paper)] pl-4 pr-1 py-1 text-[13px] font-semibold transition-transform duration-300 hover:scale-[0.98]"
            >
              <span>(916) 381-4643</span>
              <span className="w-7 h-7 rounded-full bg-[var(--red)] flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </span>
            </a>

            <button
              aria-label="Open menu"
              className="md:hidden w-9 h-9 rounded-full bg-[var(--ink)]/5 relative"
              onClick={() => setOpen(!open)}
            >
              <span
                className={`absolute left-1/2 top-1/2 w-4 h-[1.5px] bg-[var(--ink)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  open ? "rotate-45 -translate-x-1/2 -translate-y-1/2" : "-translate-x-1/2 -translate-y-[6px]"
                }`}
              />
              <span
                className={`absolute left-1/2 top-1/2 w-4 h-[1.5px] bg-[var(--ink)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  open ? "-rotate-45 -translate-x-1/2 -translate-y-1/2" : "-translate-x-1/2 translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-30 md:hidden bg-[color:var(--paper)]/95 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="pt-28 px-6 flex flex-col gap-2">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-display font-black text-4xl tracking-tight py-2 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:translate-x-2"
              style={{
                transform: open ? "translateY(0)" : "translateY(24px)",
                opacity: open ? 1 : 0,
                transitionDelay: `${80 + i * 60}ms`,
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+19163814643"
            className="mt-8 inline-flex items-center gap-3 self-start rounded-full bg-[var(--ink)] text-[color:var(--paper)] px-5 py-3 font-semibold"
          >
            (916) 381-4643
            <span className="w-8 h-8 rounded-full bg-[var(--red)] flex items-center justify-center">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 17L17 7M9 7h8v8" /></svg>
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
