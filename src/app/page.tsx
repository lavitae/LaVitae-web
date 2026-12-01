import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { SEGMENTS } from "@/data/products";
import { LEADERS } from "@/data/leadership";

const PROCESS_STEPS = [
  {
    title: "Sourcing",
    description:
      "Strong sourcing networks across domestic and international markets bring raw materials in reliably and at the right specification.",
  },
  {
    title: "Processing",
    description:
      "Domestic production and processing-oriented capabilities connect raw materials to usable, specification-matched outputs.",
  },
  {
    title: "Supply-Chain Coordination",
    description:
      "Logistics coordination and dependable supply channels keep commodities moving efficiently from supplier to end user.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-brand-100">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-brand-50),transparent_55%)]"
        />
        <Container className="relative py-20 sm:py-28">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-600">
            La Vitae Feeds Private Limited
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-brand-700 sm:text-5xl">
            Sustainable Biofuels &amp; Animal-Feed Raw Materials
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            We operate at the intersection of sustainable biofuels, agricultural processing
            and animal-feed raw materials — sourcing, processing and supplying essential
            commodities for industrial energy users and the animal-feed industry.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-brand-650"
            >
              Explore Our Products
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-brand-100 px-6 py-3 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
            >
              About La Vitae
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What We Do"
            title="Two Core Segments, One Supply Philosophy"
            description="Through domestic production, domestic and international sourcing, and processing-oriented capabilities, we connect reliable supply networks with the evolving needs of industrial customers and feed manufacturers."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {SEGMENTS.map((segment) => (
              <Link
                key={segment.id}
                href={`/products#${segment.id}`}
                className="group flex flex-col rounded-2xl border border-brand-100 bg-surface p-8 shadow-sm shadow-brand-900/5 transition-colors hover:border-brand-400"
              >
                <h3 className="text-xl font-semibold text-brand-700">{segment.title}</h3>
                <p className="mt-1 text-sm font-medium text-gold-600">{segment.kicker}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{segment.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:text-brand-700">
                  View products
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-50/60 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Approach"
            title="Beyond Conventional Trading"
            description="Our business extends beyond conventional trading. We actively engage with domestic production and processing activities while developing strong sourcing networks across domestic and international markets."
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {PROCESS_STEPS.map((step, i) => (
              <div key={step.title} className="rounded-2xl bg-surface p-7 shadow-sm shadow-brand-900/5">
                <span className="text-sm font-semibold text-gold-600">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-brand-700">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Leadership"
              title="Guided by Industry Experience"
              description="Specialised knowledge in biofuel supply, international trade and logistics shapes our vision for growth."
            />
            <Link
              href="/leadership"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              Meet our leadership
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {LEADERS.map((leader) => (
              <div key={leader.name} className="rounded-2xl border border-brand-100 bg-surface p-7">
                <h3 className="text-lg font-semibold text-brand-700">{leader.name}</h3>
                <p className="mt-1 text-sm font-medium text-gold-600">{leader.role}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{leader.bio[0]}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-brand-900 p-10 sm:flex-row sm:items-center sm:p-14">
            <div>
              <h2 className="text-2xl font-semibold text-cream sm:text-3xl">
                Looking for a dependable biofuel or feed raw-material supplier?
              </h2>
              <p className="mt-3 max-w-xl text-cream/70">
                Let&apos;s talk about your sourcing requirements and how La Vitae Feeds can
                support your supply chain.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-full bg-gold-500 px-7 py-3 text-sm font-semibold text-brand-900 transition-colors hover:bg-gold-400"
            >
              Contact Us
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
