import Link from "next/link";
import Container from "./Container";
import { CONTACT, NAV_LINKS, OFFICES, SITE } from "@/data/site";

export default async function Footer() {
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 py-10 text-cream/80">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="font-display text-xl font-bold text-cream">La Vitae Feeds</div>
          <p className="mt-2 text-[11px] text-cream/50">
            © {year} {SITE.legalName}. All rights reserved.
          </p>
          <div className="mt-4 space-y-1 text-[11px] text-cream/50">
            {OFFICES.map((office) => (
              <p key={office.label}>
                <span className="font-semibold text-cream/70">{office.label}:</span>{" "}
                {office.lines.join(", ")}
              </p>
            ))}
            <p>GSTIN: {CONTACT.gstin}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-10">
          <div className="space-y-1.5 text-[11px] text-cream/60">
            <a href={`mailto:${CONTACT.email}`} className="block transition-colors hover:text-gold-400">
              {CONTACT.email}
            </a>
            <a
              href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
              className="block transition-colors hover:text-gold-400"
            >
              {CONTACT.phone}
            </a>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-cream/80">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-gold-400">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
