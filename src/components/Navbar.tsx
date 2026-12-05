"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

const SECTIONS = [
  { id: "hero", label: PROFILE.initials },
  { id: "work", label: "Work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeLabel, setActiveLabel] = useState<string>(PROFILE.initials);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const ratio = Math.min(Math.max(window.scrollY / docHeight, 0), 1);
      setScrollProgress(ratio * 100);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id, label }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLabel(label);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#111318]/10 bg-[#f6f5f1]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Dynamic section indicator */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#111318] transition-opacity hover:opacity-75"
        >
          <span className="inline-flex h-2 w-2 rounded-full bg-[#1d4ed8]" />
          <span className="font-mono text-xs uppercase tracking-wider">
            {activeLabel}
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-[#525866] md:flex">
          <a href="#work" className="transition-colors hover:text-[#111318]">
            Work
          </a>
          <a
            href="#capabilities"
            className="transition-colors hover:text-[#111318]"
          >
            Capabilities
          </a>
          <a
            href="#experience"
            className="transition-colors hover:text-[#111318]"
          >
            Experience
          </a>
          <a href="#contact" className="transition-colors hover:text-[#111318]">
            Contact
          </a>
        </nav>

        {/* Right CTA + Mobile Menu */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="rounded-full bg-[#111318] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#1d4ed8]"
          >
            Diskusi Proyek →
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111318]/15 text-[#111318] md:hidden"
          >
            <span className="font-mono text-xs">{mobileOpen ? "✕" : "≡"}</span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#111318]/10 bg-[#f6f5f1] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-[#111318]">
            <a
              href="#work"
              onClick={() => setMobileOpen(false)}
              className="py-1"
            >
              Work
            </a>
            <a
              href="#capabilities"
              onClick={() => setMobileOpen(false)}
              className="py-1"
            >
              Capabilities
            </a>
            <a
              href="#experience"
              onClick={() => setMobileOpen(false)}
              className="py-1"
            >
              Experience
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="py-1"
            >
              Contact
            </a>
          </div>
        </div>
      )}
      {/* Scroll Progress Indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[#1d4ed8] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
