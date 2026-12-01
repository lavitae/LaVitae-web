import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { CONTACT, OFFICES, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE.legalName} about biofuel or animal-feed raw-material sourcing requirements.`,
};

const CHANNELS = [
  {
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    label: "Phone",
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
  },
];

export default function ContactPage() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Contact Us"
          title="Let's Talk About Your Sourcing Requirements"
          description="Whether you're an industrial energy user looking for dependable biomass fuel, or a feed manufacturer sourcing quality raw materials, we'd like to hear from you."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {CHANNELS.map((channel) => (
            <div
              key={channel.label}
              className="rounded-2xl border border-brand-100 bg-surface p-7 shadow-sm shadow-brand-900/5 transition-colors"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-600">
                {channel.label}
              </h3>
              <a
                href={channel.href}
                className="mt-3 block text-lg font-medium text-brand-700 hover:text-brand-600"
              >
                {channel.value}
              </a>
            </div>
          ))}
        </div>

        <h3 className="mt-14 text-sm font-semibold uppercase tracking-wider text-gold-600">
          Our Offices
        </h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {OFFICES.map((office) => (
            <div
              key={office.label}
              className="rounded-2xl border border-brand-100 bg-surface p-7 shadow-sm shadow-brand-900/5 transition-colors"
            >
              <h4 className="text-base font-semibold text-brand-700">{office.label}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                {office.lines.map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < office.lines.length - 1 && <br />}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-brand-50/60 p-7 text-sm leading-relaxed text-muted">
          Prefer email? Send us a note at{" "}
          <a href={`mailto:${CONTACT.email}`} className="font-semibold text-brand-700 hover:text-brand-600">
            {CONTACT.email}
          </a>{" "}
          with your requirement — product, quantity and destination — and we&apos;ll get back to
          you.
        </div>

        <p className="mt-6 text-xs text-muted">GSTIN: {CONTACT.gstin}</p>
      </Container>
    </section>
  );
}
