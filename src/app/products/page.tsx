import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS_OVERVIEW_IMAGE, SEGMENTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Sustainable biofuels and animal-feed raw materials, including Palm DOC Shell Fines, Palm Kernel Shell and Palm Kernel De-Oiled Cake.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-brand-100 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Products"
            title="Biofuels & Animal-Feed Raw Materials"
            description="La Vitae Feeds Private Limited operates across two core segments. Through domestic production, domestic and international sourcing, and processing-oriented capabilities, we work to connect reliable supply networks with the evolving needs of industrial customers and feed manufacturers."
          />

          <div className="mt-8 flex flex-wrap gap-3">
            {SEGMENTS.map((segment) => (
              <a
                key={segment.id}
                href={`#${segment.id}`}
                className="rounded-full border border-brand-100 px-5 py-2 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
              >
                {segment.title}
              </a>
            ))}
          </div>

          <div className="mt-10 w-full overflow-hidden rounded-2xl border border-brand-100">
            <Image
              src={PRODUCTS_OVERVIEW_IMAGE}
              alt="Palm Kernel Shell, Palm DOC Shell Fines and Palm De-Oiled Cake side by side"
              width={1536}
              height={1024}
              className="h-auto w-full"
              sizes="(min-width: 1024px) 896px, 100vw"
              priority
            />
          </div>
        </Container>
      </section>

      {SEGMENTS.map((segment, index) => (
        <section
          key={segment.id}
          id={segment.id}
          className={`scroll-mt-16 py-20 sm:py-24 ${
            index % 2 === 1 ? "bg-brand-50/60" : ""
          }`}
        >
          <Container>
            <SectionHeading eyebrow={segment.kicker} title={segment.title} />
            <div className="mt-6 max-w-3xl space-y-4">
              {segment.paragraphs.map((paragraph, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <h3 className="mt-12 text-sm font-semibold uppercase tracking-wider text-gold-600">
              Our Products
            </h3>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {segment.products.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          </Container>
        </section>
      ))}
    </>
  );
}
