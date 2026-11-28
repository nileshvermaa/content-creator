"use client";

import { useState } from "react";
import { Icon } from "./ds";
import { site } from "@/lib/data";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Résumé", href: "#resume" },
  { label: "Brands", href: "#brands" },
  { label: "Showcase", href: "#watch" },
];

const linkClass =
  "border-b-2 border-transparent py-2 text-[12px] font-bold uppercase tracking-[0.16em] text-ink-muted transition-colors duration-150 hover:border-brand hover:text-ink";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-surface/95 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center gap-8 px-6 py-3 md:px-10"
      >
        <a
          href="#home"
          className="font-display text-[24px] leading-none tracking-[0.04em] text-ink"
          aria-label={`${site.name} — home`}
        >
          PRAGATI
        </a>

        <ul className="mr-auto hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={linkClass}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="db-btn db-btn--primary db-btn--sm ml-auto hidden md:inline-flex">
          Work with me
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="ml-auto flex size-11 items-center justify-center rounded-full border border-line-strong text-ink md:hidden"
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-surface px-6 pb-6 pt-2 md:hidden">
          {[...links, { label: "Contact", href: "#contact" }].map((l) => (
            <li key={l.href} className="border-b border-line">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-4 font-serif text-[24px] font-semibold leading-tight text-ink"
              >
                {l.label}
                <Icon name="chevron-right" size={20} className="text-ink-muted" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
