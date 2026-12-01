"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Building2, Home, Mail, Package, Users, type LucideIcon } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { NAV_LINKS } from "@/data/site";

const NAV_ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/about": Building2,
  "/products": Package,
  "/leadership": Users,
  "/contact": Mail,
};

function useActivePath(pathname: string) {
  return (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
}

export default function Navbar() {
  const pathname = usePathname();
  const isActive = useActivePath(pathname);

  return (
    <>
      <header className="site-header sticky top-0 z-50 px-3 pt-3 sm:px-4 lg:px-6 lg:pt-4">
        <div className="mx-auto w-full max-w-6xl">
          <div className="glass flex h-14 items-center justify-between rounded-2xl px-4 lg:h-16 lg:px-6">
            <Logo className="text-base lg:text-lg" priority />

            <nav className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-brand-600 ${
                    isActive(link.href) ? "text-brand-700" : "text-ink/70"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <ThemeToggle />
              <Link
                href="/contact"
                className="rounded-full bg-brand-600 px-5 py-2 text-sm font-medium text-cream transition-colors hover:bg-brand-650"
              >
                Get in Touch
              </Link>
            </nav>

            <ThemeToggle className="lg:hidden" />
          </div>
        </div>
      </header>

      <nav className="glass pb-safe fixed inset-x-3 bottom-3 z-50 flex items-center justify-around rounded-2xl px-1 py-1.5 sm:inset-x-6 lg:hidden">
        {NAV_LINKS.map((link) => {
          const Icon = NAV_ICONS[link.href];
          const active = isActive(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`relative flex flex-1 flex-col items-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] font-medium transition-colors ${
                active ? "bg-brand-50 text-brand-700" : "text-ink/60"
              }`}
            >
              {Icon && <Icon className="h-5 w-5" strokeWidth={active ? 2.25 : 2} />}
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
