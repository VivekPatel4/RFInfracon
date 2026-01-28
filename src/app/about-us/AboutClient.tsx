"use client"
import CallToActionSection from "@/components/Layout/CallToActionSection";
import AboutInfraconSection from '@/components/about/AboutInfraconSection';
import Achievements from '@/components/ui/Achievements';
import MissionVisionSection from '@/components/about/MissionVisionSection';
import ServicesSection from '@/components/Layout/ServicesSection';
import TestimonialsSection from '@/components/Layout/TestimonialsSection';
import ImageBanner from '@/components/ui/ImageBanner';

export default function AboutUsPage() {

    const services = [
        {
            id: '1',
            title: 'PEB Steel Buildings',
            description: 'Engineered pre-engineered buildings designed for velocity, electricity, and scalability in commercial environments.',
            isActive: false
        },
        {
            id: '2',
            title: 'Industrial Shed Construction',
            description: 'Heavy-obligation factory sheds optimized for machinery, ventilation, and manufacturing workflows.',
            isActive: false
        },
        {
            id: '3',
            title: 'Warehouse Construction',
            description: 'Modern warehouses with green layouts, high clean heights, and logistics-friendly designs.',
            isActive: false
        },
        {
            id: '4',
            title: 'Civil Construction & RCC Works',
            description: 'Strong foundations, flooring, and RCC structures are integrated seamlessly with metal homes.',
            isActive: false
        },
        {
            id: '5',
            title: 'Turnkey Industrial EPC Projects',
            description: 'Single-factor execution overlaying making plans, layout, fabrication, production, and coordination.',
            isActive: false
        },
        {
            id: '6',
            title: 'Structural Steel Fabrication',
            description: 'Precision-fabricated metallic additives, including columns, rafters, mezzanine flooring, and structures.',
            isActive: false
        },
        {
            id: '7',
            title: 'Precast Boundary Walls',
            description: 'Precast boundary walls are prefabricated concrete panels manufactured under controlled conditions and installed on-site. These panels are securely placed between precast or RCC columns, eliminating the need for conventional brickwork and enabling faster, cleaner construction.',
            isActive: false
        },
        {
            id: '8',
            title: 'Prefab Building Solutions',
            description: 'Quick-to-installation prefab structures for industrial, garage, and software applications.',
            isActive: false
        }
    ];

    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            <ImageBanner
                description="Ridhish Factory Infracon is a professionally controlled business infrastructure organisation delivering better manufacturing unit answers through engineered PEB structures, industrial production, and turnkey execution. We partner with producers, logistics operators, and business builders to create facilities that are strong, scalable, and execution-ready. From idea planning to final handover, our focus stays on structural integrity, operational efficiency, and long-term cost."
                children={
                    <h1 className="text-2xl sm:text-4xl md:text-5xl max-w-[90%] md:max-w-[80%] lg:max-w-[60%] font-bold text-(--text-white) mb-4 md:mb-5">
                        <span className="text-(--text-white)">Your Trusted Partner in</span><br></br>
                        <span className="text-(--text-brand)">Industrial Excellence</span>
                    </h1>
                }
                backgroundImage='/About/about-hero-bg.png'
                breadcrumbText='About Us' />
            <AboutInfraconSection />
            <MissionVisionSection />
            <Achievements
                title="Our Achievements"
                className="w-full"
                subtitle="We offer comprehensive pre-engineered building solutions tailored to your specific needs"
                stats={[
                    { value: 15, label: "Years of industry experience" },
                    { value: 35, label: "Facilities supported" },
                    { value: 105, label: "Projects carried out" },
                    { value: 85, label: "Happy Clients" },
                ]} />
            <ServicesSection title="Comprehensive" services={services} />
            <TestimonialsSection />
            <CallToActionSection title="Ready to Start your Next Project?" description="Get a Free Quote nowadays and construct with confidence." ButtonName="Get a Free Quote" />
        </main>
    );
}
