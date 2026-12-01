import Link from "next/link";
import Container from "./Container";
import Logo from "./Logo";
import { CONTACT, NAV_LINKS, OFFICES, SITE } from "@/data/site";

export default async function Footer() {
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-brand-100 bg-brand-900 text-cream/90">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo className="text-lg" inverted />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
            {SITE.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-cream/50">
            Navigate
          </h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-cream/80 transition-colors hover:text-gold-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-cream/50">
            Contact
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-gold-400">
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                className="transition-colors hover:text-gold-400"
              >
                {CONTACT.phone}
              </a>
            </li>
            <li className="text-cream/60">{OFFICES[0].lines.join(", ")}</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-cream/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.legalName}. All rights reserved.
          </p>
          <p>Sustainable Biofuels · Animal-Feed Raw Materials</p>
        </Container>
      </div>
    </footer>
  );
}
