import IndustryContentSection from '@/components/industrial-served/IndustryContentSection';
import HowWeServeSection from '@/components/industrial-served/HowWeServeSection';
import BuildingSolutionsSection from '@/components/industrial-served/BuildingSolutionsSection';
import WhyChooseIndustrySection from '@/components/industrial-served/WhyChooseIndustrySection';
import FAQSection from '@/components/industrial-served/FAQSection';
import Banner from '@/components/ui/Banner';

export default function IndustrialDetailPage() {
    const serviceSteps = [
        {
            step: 1,
            icon: '/industrial-served/Manufacturing-icon.svg',
            title: 'Consultation & Analysis',
            description: 'We analyze your production workflows, machinery requirements, and future expansion plans.'
        },
        {
            step: 2,
            icon: '/industrial-served/Manufacturing-icon.svg',
            title: 'Custom Engineering',
            description: 'We analyze your production workflows, machinery requirements, and future expansion plans.'
        },
        {
            step: 3,
            icon: '/industrial-served/Manufacturing-icon.svg',
            title: 'Rapid Construction',
            description: 'We analyze your production workflows, machinery requirements, and future expansion plans.'
        },
        {
            step: 4,
            icon: '/industrial-served/Manufacturing-icon.svg',
            title: 'Quality Assurance',
            description: 'We analyze your production workflows, machinery requirements, and future expansion plans.'
        }
    ];

    const buildingSolutions = [
        {
            title: 'Heavy Manufacturing Units',
            description: 'Structures designed for heavy machinery with reinforced foundations and crane provisions.'
        },
        {
            title: 'Assembly Line Facilities',
            description: 'Optimized layouts for linear production processes with efficient material flow.'
        },
        {
            title: 'Multi-Level Production',
            description: 'Mezzanine floors and multi-story designs to maximize vertical space utilization.'
        },
        {
            title: 'Ancillary Buildings',
            description: 'Administrative blocks, canteens, and utility buildings that complement main production facilities.'
        }
    ];

    const benefits = [
        { text: 'Clear span designs up to 90 meters for unobstructed production floors' },
        { text: 'Heavy-duty crane support systems integrated into the structure' },
        { text: 'Flexible layouts adaptable to changing production requirements' },
        { text: 'Quick construction timelines minimizing operational disruption' },
        { text: 'Energy-efficient designs reducing long-term operational costs' },
        { text: 'Compliance with industrial safety and building codes' }
    ];

    const faqs = [
        {
            question: 'What is the typical construction timeline for a manufacturing facility?',
            answer: 'Construction timelines vary based on project size and complexity, but typically range from 4-8 months for standard manufacturing facilities. Our pre-engineered approach significantly reduces construction time compared to conventional methods.'
        },
        {
            question: 'Can the building be expanded in the future?',
            answer: 'Yes, our PEB structures are designed with future expansion in mind. We can easily add bays, extend the length, or increase the height of your facility as your business grows.'
        },
        {
            question: 'What crane capacities can be accommodated?',
            answer: 'Our structures can support crane capacities ranging from 5 tons to 50+ tons, with custom engineering available for specialized requirements. We integrate crane support systems directly into the building design.'
        },
        {
            question: 'Are these buildings suitable for heavy machinery?',
            answer: 'Absolutely. Our manufacturing facilities are specifically designed to accommodate heavy machinery, with reinforced foundations, proper load distribution, and adequate floor loading capacity.'
        }
    ];

    return (
        <main className="flex min-h-screen flex-col items-center justify-between">

            <Banner
                breadcrumb="INDUSTRIAL SERVED"
                backgroundImage="/industrial-served/Industries-Served-details-hero-bg.png"
                children={<h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
                    <span className="text-(--text-brand)">Manufacturing <span className="text-(--text-white)">Industries</span></span>
                </h1>}
                description='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.'
            />

            {/* Content Section */}
            <IndustryContentSection
                title="Manufacturing Industry Expertise"
                description="The manufacturing sector demands robust, flexible structures that can accommodate heavy machinery, overhead cranes, and evolving production lines. RF Infracon specializes in designing and constructing PEB facilities that maximize operational efficiency while ensuring structural integrity for decades of industrial use."
                image="/industrial-served/details-content.jpg"
            />

            {/* How We Serve Section */}
            <HowWeServeSection
                industryName="Manufacturing"
                subtitle="Our systematic approach ensures that every project meets industry-specific requirements and exceeds expectations."
                steps={serviceSteps}
            />

            {/* Building Solutions Section */}
            <BuildingSolutionsSection
                industryName="Manufacturing"
                solutions={buildingSolutions}
            />

            {/* Why Choose Section */}
            <WhyChooseIndustrySection
                industryName="Manufacturing"
                subtitle="Our industry-specific approach delivers tangible benefits for your operations."
                benefits={benefits}
            />

            {/* FAQ Section */}
            <FAQSection faqs={faqs} />
        </main>
    );
}
