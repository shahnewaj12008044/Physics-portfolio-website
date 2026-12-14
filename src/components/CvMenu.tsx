"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download } from "lucide-react";

type CvLink = { label: string; href: string };

const buttonClass =
  "inline-flex items-center gap-2 rounded-full border border-quantum-green/40 bg-quantum-green/10 px-6 py-3 text-sm font-semibold text-quantum-green transition-colors hover:bg-quantum-green/20";

export default function CvMenu({ links }: { links: CvLink[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (links.length === 0) return null;

  // A single CV needs no menu.
  if (links.length === 1) {
    return (
      <a href={links[0].href} target="_blank" rel="noopener noreferrer" className={buttonClass}>
        <Download className="h-4 w-4" />
        Download CV
      </a>
    );
  }

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={buttonClass}
      >
        <Download className="h-4 w-4" />
        Download CV
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full z-50 mt-2 min-w-full overflow-hidden rounded-2xl border border-slate-700 bg-void-800/95 p-1 shadow-xl backdrop-blur"
        >
          {links.map((cv) => (
            <a
              key={cv.href}
              role="menuitem"
              href={cv.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm text-slate-200 transition-colors hover:bg-quantum-green/15 hover:text-white"
            >
              <Download className="h-4 w-4 text-quantum-green" />
              {cv.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
