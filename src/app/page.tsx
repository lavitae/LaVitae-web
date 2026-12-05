import Link from "next/link";
import { CheckCircle2, Factory, Flame, Globe2, Mail, MapPin, Truck, Wheat } from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import LeaderCard from "@/components/LeaderCard";
import ContactForm from "@/components/ContactForm";
import { SEGMENTS } from "@/data/products";
import { LEADERS, LEADERSHIP_CLOSING } from "@/data/leadership";
import { CONTACT, OFFICES } from "@/data/site";

const TRUST_ITEMS = [
  { icon: Globe2, label: "Domestic & International Sourcing" },
  { icon: Factory, label: "Processing-Oriented Capabilities" },
  { icon: Truck, label: "Supply-Chain Coordination" },
];

const VALUE_LIST = [
  {
    title: "Sustainable Biofuels",
    detail: "Biomass fuel sourcing for suitable industrial applications.",
  },
  {
    title: "Animal-Feed Raw Materials",
    detail: "Palm-based ingredients for feed manufacturers and bulk buyers.",
  },
  {
    title: "Connected Supply Networks",
    detail: "Domestic and international sourcing with logistics coordination.",
  },
];

const APPROACH_STEPS = [
  {
    title: "Understand the requirement",
    detail:
      "Work with customers to understand intended application, product specifications and procurement needs.",
  },
  {
    title: "Connect sourcing networks",
    detail: "Leverage supplier relationships and domestic or international sourcing channels.",
  },
  {
    title: "Coordinate supply",
    detail:
      "Bring together processing-oriented capabilities, logistics and supply-chain coordination.",
  },
  {
    title: "Build lasting partnerships",
    detail:
      "Focus on operational efficiency, quality expectations and dependable long-term relationships.",
  },
];

const SEGMENT_META: Record<string, { label: string; icon: typeof Flame; heading: string; subtitle: string }> = {
  biofuels: {
    label: "01 / Sustainable Biofuels",
    icon: Flame,
    heading: "Biomass for Industrial Energy",
    subtitle: "Palm-processing by-products for compatible industrial applications.",
  },
  "animal-feed": {
    label: "02 / Animal-Feed Raw Materials",
    icon: Wheat,
    heading: "Raw Materials for Feed Manufacturing",
    subtitle: "Agricultural ingredients sourced for nutritional and procurement requirements.",
  },
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-[linear-gradient(118deg,#0d2b21_0%,#153d31_58%,#1c4536_100%)] text-white"
        id="home"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[380px] -right-[260px] h-[760px] w-[760px] rounded-full border border-white/10 shadow-[0_0_0_70px_rgba(220,233,194,0.035),0_0_0_145px_rgba(220,233,194,0.025)]"
        />
        <Container className="relative grid gap-10 py-14 sm:gap-14 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.22em] text-[#c6d7a2] uppercase before:h-px before:w-7 before:bg-gold-500">
              Connecting supply with opportunity
            </p>
            <h1 className="mt-6 max-w-xl font-display text-[clamp(2.5rem,5.4vw,4.3rem)] leading-[1.04] font-medium tracking-tight">
              Reliable resources.
              <br />
              <em className="text-[#c8d8a5] font-normal not-italic">Responsible growth.</em>
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-[1.9] text-[#d7e2d9]">
              La Vitae Feeds connects industrial energy users and feed manufacturers with
              dependable sources of biomass fuels and palm-based feed ingredients. We bring
              together industry knowledge, sourcing networks and supply-chain coordination to
              create value across essential commodity markets.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="#products"
                className="inline-flex items-center gap-2 rounded-full bg-[#e6edda] px-7 py-3.5 text-sm font-bold text-brand-700 transition-colors hover:bg-white"
              >
                Explore Our Products <span aria-hidden>→</span>
              </Link>
              <Link
                href="#about"
                className="rounded-full px-2 py-3 text-sm font-bold text-[#edf2e9] underline-offset-4 hover:underline"
              >
                Discover La Vitae ↓
              </Link>
            </div>
          </div>

          <div
            aria-label="Abstract botanical illustration representing sustainable resources"
            className="hero-art"
          >
            <div className="art-circle">
              <div className="leaf-shape" />
            </div>
            <div className="art-tag tag-one">
              <span className="tag-icon">
                <Flame className="h-4 w-4" />
              </span>
              <span>
                Biomass Fuels
                <small>Industrial energy solutions</small>
              </span>
            </div>
            <div className="art-tag tag-two">
              <span className="tag-icon">
                <Wheat className="h-4 w-4" />
              </span>
              <span>
                Feed Ingredients
                <small>Raw materials for manufacturers</small>
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust strip */}
      <div className="border-b border-line bg-brand-50/60">
        <Container className="grid gap-5 py-6 sm:grid-cols-3">
          {TRUST_ITEMS.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-3 text-center text-[11px] font-bold tracking-wide text-brand-700 sm:justify-start sm:text-left"
            >
              <Icon className="h-5 w-5 shrink-0 text-gold-600" />
              {label}
            </div>
          ))}
        </Container>
      </div>

      {/* About */}
      <section className="py-16 sm:py-24 lg:py-28" id="about">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About La Vitae"
              title="Building connections across essential industries."
            />
            <p className="mt-5 max-w-2xl text-[15px] leading-[1.9] text-muted">
              La Vitae Feeds Private Limited operates at the intersection of sustainable biofuels,
              agricultural processing and animal-feed raw materials. We focus on sourcing,
              processing and supplying essential commodities to meet the evolving needs of
              industrial energy users and the animal-feed industry.
            </p>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.9] text-muted">
              Our business extends beyond conventional trading. By connecting raw material
              sourcing with processing capabilities and efficient supply-chain management, we aim
              to create greater value across the commodity supply chain.
            </p>
          </div>

          <aside className="rounded-[24px] border border-line bg-brand-50 p-6 shadow-[0_18px_48px_rgba(27,57,39,0.055)] sm:p-9">
            <div className="font-display text-5xl font-medium text-brand-700 sm:text-6xl">02</div>
            <p className="mt-3 mb-6 text-[13px] text-muted">
              Core business segments, connected by a shared focus on dependable sourcing and
              long-term relationships.
            </p>
            <div className="h-px bg-line" />
            <div className="mt-6 grid gap-5">
              {VALUE_LIST.map((item) => (
                <div key={item.title} className="flex items-start gap-3.5">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-700" />
                  <div>
                    <strong className="block text-[13px] text-brand-700">{item.title}</strong>
                    <small className="mt-0.5 block text-[12px] text-muted">{item.detail}</small>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </Container>
      </section>

      {/* Products */}
      <section className="bg-[linear-gradient(180deg,#f4f3ec_0%,#f8f7f1_100%)] py-16 sm:py-24 lg:py-28" id="products">
        <Container>
          <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="What we supply"
              title="Products for energy and feed value chains."
            />
            <p className="max-w-md text-[14px] leading-[1.9] text-muted">
              We work to connect reliable supply networks with the evolving requirements of
              industrial customers and feed manufacturers.
            </p>
          </div>

          <div className="mb-10 flex flex-wrap gap-3">
            {SEGMENTS.map((segment) => (
              <a
                key={segment.id}
                href={`#${segment.id}`}
                className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-bold text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
              >
                {segment.id === "biofuels" ? "Biofuels" : "Animal-Feed Raw Materials"}
              </a>
            ))}
          </div>

          {SEGMENTS.map((segment, i) => {
            const meta = SEGMENT_META[segment.id];
            const Icon = meta.icon;
            return (
              <div key={segment.id} id={segment.id} className={i > 0 ? "mt-16" : ""}>
                <p className="text-[10px] font-extrabold tracking-[0.16em] text-gold-600 uppercase">
                  {meta.label}
                </p>
                <div className="mt-4 mb-7 flex items-center gap-4">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-brand-700 sm:text-[28px]">
                      {meta.heading}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-muted">{meta.subtitle}</p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {segment.products.map((product) => (
                    <ProductCard key={product.name} product={product} />
                  ))}
                </div>
              </div>
            );
          })}

          <p className="mt-10 max-w-3xl text-[12px] leading-relaxed text-muted">
            Product suitability and specifications may vary by source and batch. Final parameters
            should be confirmed against the buyer&apos;s requirements and agreed product
            documentation.
          </p>
        </Container>
      </section>

      {/* Leadership */}
      <section className="py-16 sm:py-24 lg:py-28" id="leadership">
        <Container>
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Our leadership"
              title="Experience that strengthens every connection."
            />
            <p className="max-w-md text-[14px] leading-[1.9] text-muted">
              Our business is guided by industry experience, practical expertise and a commitment
              to building dependable supply networks.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {LEADERS.map((leader) => (
              <LeaderCard key={leader.name} leader={leader} />
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-[14px] leading-[1.9] text-muted">
            {LEADERSHIP_CLOSING}
          </p>
        </Container>
      </section>

      {/* Approach */}
      <section className="bg-brand-700 py-16 text-white sm:py-24 lg:py-28" id="approach">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-extrabold tracking-[0.18em] text-gold-400 uppercase">
              Our approach to growth
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Beyond conventional trading.
            </h2>
            <p className="mt-5 max-w-lg text-[14px] leading-[1.9] text-[#cad8ce]">
              We work to bridge the gap between producers, processors and end users. Our approach
              combines industry knowledge, strategic sourcing, processing-oriented solutions and
              logistics coordination to support dependable supply and long-term business
              relationships.
            </p>
          </div>

          <div className="grid">
            {APPROACH_STEPS.map((step, i) => (
              <div
                key={step.title}
                className={`grid grid-cols-[42px_1fr] gap-4 py-5 ${
                  i < APPROACH_STEPS.length - 1 ? "border-b border-white/15" : ""
                }`}
              >
                <div className="font-display text-xl text-[#c6d7a2]">0{i + 1}</div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                  <p className="mt-1 text-[12px] leading-[1.8] text-[#c4d2c8]">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact */}
      <section className="bg-cream py-16 sm:py-24 lg:py-28" id="contact">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="pt-2">
            <p className="text-xs font-extrabold tracking-[0.18em] text-gold-600 uppercase">
              Start a conversation
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-brand-700 sm:text-[44px]">
              Have a sourcing requirement?
            </h2>
            <p className="mt-5 max-w-md text-[14px] leading-[1.9] text-muted">
              Tell us what you are looking for. Whether you need biomass fuel for industrial use
              or raw materials for feed manufacturing, our team would be glad to understand your
              requirement.
            </p>

            <div className="mt-7 flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <div>
                <strong className="block text-[13px] text-brand-700">Email</strong>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-[13px] text-muted transition-colors hover:text-brand-600"
                >
                  {CONTACT.email}
                </a>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Factory className="h-4.5 w-4.5" />
              </div>
              <div>
                <strong className="block text-[13px] text-brand-700">Business enquiries</strong>
                <span className="text-[13px] text-muted">
                  Biofuels · Feed ingredients · Sourcing · Logistics
                </span>
                <div className="mt-1 text-[13px] text-muted">
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-brand-600">
                    {CONTACT.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {OFFICES.map((office) => (
                <div key={office.label} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <strong className="block text-[13px] text-brand-700">{office.label}</strong>
                    <span className="text-[13px] leading-relaxed text-muted">
                      {office.lines.join(", ")}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[11px] font-semibold tracking-wide text-muted">
              GSTIN: {CONTACT.gstin}
            </p>
          </div>

          <ContactForm />
        </Container>
      </section>
    </>
  );
}
