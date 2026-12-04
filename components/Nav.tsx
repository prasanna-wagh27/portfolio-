"use client";

import { useEffect, useState } from "react";

import { EMAIL, RESUME } from "@/lib/site";
import CommandMenu from "./CommandMenu";

const SECTIONS = [
  { hash: "#work", label: "Work" },
  { hash: "#experience", label: "Experience" },
  { hash: "#education", label: "Education" },
  { hash: "#stack", label: "Stack" },
  { hash: "#contact", label: "Contact" },
];

/**
 * `home` keeps section links as bare hashes on the homepage so they scroll
 * rather than navigate, and rewrites them to /#hash everywhere else.
 */
export default function Nav({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const href = (hash: string) => (home ? hash : `/${hash}`);

  return (
    <>
      <header className="topbar">
        <a className="logo" href={home ? "#top" : "/"}>
          prasanna wagh<sup>pune</sup>
        </a>

        <nav className="topbar-links hidden lg:flex" aria-label="Sections">
          {SECTIONS.map((l) => (
            <a key={l.hash} href={href(l.hash)}>
              {l.label}
            </a>
          ))}
        </nav>

        <CommandMenu />

        <a className="btn dark sm hidden sm:inline-flex" href={RESUME} target="_blank" rel="noopener">
          Résumé
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 2.5v9m0 0 3.2-3.2M8 11.5 4.8 8.3M2.5 13.5h11" />
          </svg>
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="btn sm lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>

      {open ? (
        <div id="mobile-menu" className="sticky top-[60px] z-40 border-y border-line bg-white min-[701px]:top-[72px] lg:hidden">
          <nav className="px-[18px]" aria-label="Sections">
            <ul>
              {SECTIONS.map((l) => (
                <li key={l.hash} className="border-b border-line last:border-0">
                  <a
                    href={href(l.hash)}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 text-[17px] font-medium tracking-[-0.02em] text-ink"
                  >
                    {l.label}
                    <span className="mono" aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex gap-2 pb-5 pt-1">
              <a className="btn dark flex-1" href={RESUME} target="_blank" rel="noopener">
                Résumé
              </a>
              <a className="btn flex-1" href={`mailto:${EMAIL}`}>
                Email
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
