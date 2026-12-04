import type { Metadata } from 'next';
import Container from '@/components/Container';
import SectionHeading from '@/components/SectionHeading';

export const metadata: Metadata = {
    title: 'About',
    description:
        'La Vitae Feeds Private Limited operates at the intersection of sustainable biofuels, agricultural processing and animal-feed raw materials.',
};

const SECTIONS = [
    {
        // number: "01",
        title: 'Who We Are',
        paragraphs: [
            'La Vitae Feeds Private Limited operates at the intersection of sustainable biofuels, agricultural processing and animal-feed raw materials. We focus on sourcing, processing and supplying essential commodities to meet the evolving needs of industrial energy users and the animal-feed industry.',
        ],
    },
    {
        // number: "02",
        title: 'Beyond Conventional Trading',
        paragraphs: [
            'Our business extends beyond conventional trading. We actively engage with domestic production and processing activities while developing strong sourcing networks across domestic and international markets.',
            'By connecting raw material sourcing with processing capabilities and efficient supply-chain management, we aim to create greater value across the commodity supply chain.',
        ],
    },
    {
        // number: "03",
        title: 'Our Approach to Growth',
        paragraphs: [
            'With a focus on biofuels and palm-based feed ingredients, we work to bridge the gap between producers, processors and end users. Our approach combines industry knowledge, strategic sourcing, processing-oriented solutions and logistics coordination to support dependable supply and long-term business relationships.',
            'Driven by a commitment to operational efficiency, quality and sustainable growth, La Vitae Feeds continues to explore opportunities across production, processing and commodity supply, building a versatile business equipped to serve the changing requirements of the industries we operate in.',
        ],
    },
];

export default function AboutPage() {
    return (
        <>
            <section className='border-b border-brand-100 py-20 sm:py-24'>
                <Container>
                    <SectionHeading eyebrow='About La Vitae' title='Who We Are' />
                </Container>
            </section>

            <section className='py-20 sm:py-24'>
                <Container className='max-w-4xl'>
                    <div className='space-y-16'>
                        {SECTIONS.map((section) => (
                            <div key={section.number} className='grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-10'>
                                <div className='flex items-start gap-4 sm:block'>
                                    <span className='text-3xl font-semibold text-gold-500/70'>{section.number}</span>
                                </div>
                                <div>
                                    <h2 className='text-2xl font-semibold text-brand-700'>{section.title}</h2>
                                    <div className='mt-4 space-y-4'>
                                        {section.paragraphs.map((paragraph, i) => (
                                            <p key={i} className='text-[15px] leading-relaxed text-muted'>
                                                {paragraph}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </>
    );
}

