"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS, SITE } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-brand-900 text-cream/90">
        <div className="mx-auto flex min-h-[32px] w-full max-w-6xl items-center justify-center gap-5 px-4 py-1.5 text-center text-[9px] leading-snug font-semibold tracking-[0.1em] uppercase sm:min-h-[34px] sm:justify-between sm:px-6 sm:text-[10px] sm:tracking-[0.13em] lg:px-8">
          <span>Dependable Sourcing · Responsible Supply · Long-Term Partnerships</span>
          <span className="hidden sm:inline">{SITE.legalName}</span>
        </div>
      </div>

      <header className="glass sticky top-0 z-50 border-b border-brand-100/60">
        <div className="relative mx-auto flex min-h-[56px] w-full max-w-6xl items-center justify-between gap-4 px-4 sm:min-h-[64px] sm:gap-6 sm:px-6 lg:px-8">
          <Logo priority />

          <button
            type="button"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 rounded-full p-2 text-brand-700 transition-colors hover:bg-brand-50 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <nav
            className={`${
              open ? "flex" : "hidden"
            } absolute inset-x-0 top-full flex-col items-stretch gap-0 border-b border-brand-100 bg-background px-4 pb-4 sm:px-6 lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0`}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-brand-100 py-3 text-sm font-semibold text-brand-600/90 transition-colors hover:text-gold-600 lg:border-0 lg:py-0"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 px-5 py-3 text-sm font-bold text-cream shadow-[0_8px_20px_rgba(15,54,39,0.12)] transition-colors hover:bg-brand-600 lg:mt-0 lg:py-2.5"
            >
              Discuss a Requirement <span aria-hidden>↗</span>
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
