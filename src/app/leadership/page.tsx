import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import LeaderCard from "@/components/LeaderCard";
import { LEADERS, LEADERSHIP_CLOSING } from "@/data/leadership";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Industry experience in biofuel supply, international trade and logistics guides La Vitae Feeds' leadership team.",
};

export default function LeadershipPage() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Our Leadership"
          title="Guided by Industry Experience"
          description="At La Vitae Feeds Private Limited, our business is guided by industry experience, practical expertise and a commitment to building dependable supply networks. Our leadership brings together specialised knowledge in biofuel supply, international trade and logistics, supporting our vision for growth across biofuels and animal-feed raw materials."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {LEADERS.map((leader) => (
            <LeaderCard key={leader.name} leader={leader} />
          ))}
        </div>

        <p className="mx-auto mt-14 max-w-2xl text-center text-base leading-relaxed text-muted">
          {LEADERSHIP_CLOSING}
        </p>
      </Container>
    </section>
  );
}
