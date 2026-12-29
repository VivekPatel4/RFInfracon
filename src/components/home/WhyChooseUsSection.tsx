'use client';
import Image from 'next/image';
import {
    HiOutlineShieldCheck,
    HiOutlineCubeTransparent,
    HiOutlineBriefcase,
    HiOutlineCog,
    HiOutlineClock,
    HiOutlineLocationMarker
} from 'react-icons/hi';
import Badge from '../ui/Badge';

interface Feature {
    id: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
}

export default function WhyChooseUsSection() {
    const features: Feature[] = [
        {
            id: '1',
            icon: HiOutlineCog,
            title: 'In-House Fabrication Capability',
            description: 'Better control over fabrication quality, production sequencing and coordination with project drawings.',
        },
        {
            id: '2',
            icon: HiOutlineCubeTransparent,
            title: 'PEB & Civil Coordination',
            description: 'Structural and civil requirements are reviewed together to reduce interface issues between foundations, anchor bolts and the steel structure.',
        },
        {
            id: '3',
            icon: HiOutlineBriefcase,
            title: 'Industrial Project Experience',
            description: 'Experience across manufacturing, warehousing, engineering, pharma, agro and other industrial applications.',
        },
        {
            id: '4',
            icon: HiOutlineShieldCheck,
            title: 'Engineering-Focused Planning',
            description: 'Building parameters are evaluated around span, height, loads, machinery, operational flow and future requirements.',
        },
        {
            id: '5',
            icon: HiOutlineClock,
            title: 'Structured Project Execution',
            description: 'Fabrication, dispatch and erection activities are coordinated according to the project schedule and site readiness.',
        },
        {
            id: '6',
            icon: HiOutlineLocationMarker,
            title: 'Gujarat Industrial-Belt Experience',
            description: 'Experience working across Ahmedabad and important manufacturing regions of Gujarat helps the team understand local industrial project conditions.',
        },
    ];

    return (
        <section
            aria-label="Why Industrial Businesses Choose RF Infra"
            className="relative w-full bg-(--primary-foreground) overflow-hidden py-8 sm:py-12 md:py-16 lg:py-20"
        >
            {/* Animated Building Sketch Background */}
            <div
                className="hidden md:block absolute bottom-0 left-0 w-[24rem] h-180 pointer-events-none mix-blend-multiply z-0"
            >
                <Image
                    src="/home/building-sketch-animated.svg"
                    alt="Background Pattern"
                    fill
                    className="object-contain object-bottom"
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10">

                {/* Section Header with Single-Line Title on Desktop */}
                <div className="text-center w-full max-w-5xl mx-auto space-y-4 mb-12 md:mb-16 animate-fadeInUp">
                    <Badge text="Why RF Infra" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[44px] font-bold font-play text-gray-900 leading-tight lg:whitespace-nowrap">
                        Why Industrial Businesses Choose <span className="text-(--text-brand)">RF Infra?</span>
                    </h2>
                    <p className="font-opensans text-gray-600 text-base md:text-lg leading-relaxed max-w-4xl mx-auto pt-1">
                        Industrial construction requires coordination between engineering decisions, fabrication, civil execution and site conditions. RF Infra follows a structured execution approach designed to reduce avoidable project-stage conflicts.
                    </p>
                </div>

                {/* Main Content Grid */}
                <div className="flex flex-col xl:flex-row items-center gap-10 xl:gap-12">

                    {/* Left Column: Image Card */}
                    <div className="w-full xl:w-1/3 flex justify-center xl:justify-start animate-zoomIn delay-300">
                        <div className="relative w-72 sm:w-80 md:w-88 h-96 sm:h-104 md:h-112 bg-gray-200 rounded-[30px] overflow-hidden shadow-2xl border border-gray-200 hover:scale-105 transition-transform duration-500 group">
                            <Image
                                src="/home/worker2.png"
                                alt="Engineers and Construction Team at RF Infracon"
                                fill
                                className="object-cover object-top"
                            />
                        </div>
                    </div>

                    {/* Right Column: 6 Feature Cards in 2-Column Grid */}
                    <div className="w-full xl:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 animate-slideInRight delay-200">
                        {features.map((feature, idx) => {
                            const IconComp = feature.icon;
                            return (
                                <div
                                    key={feature.id}
                                    style={{ animationDelay: `${idx * 80}ms` }}
                                    className="p-5 sm:p-6 bg-white/90 backdrop-blur-xs rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md hover:border-(--primary-light) transition-all duration-300 flex flex-col justify-between group"
                                >
                                    <div>
                                        {/* Card Header: Icon & Title */}
                                        <div className="flex items-start gap-3.5 mb-2.5">
                                            <div className="w-9 h-9 rounded-lg bg-(--bg-brand-soft) text-(--text-brand) flex items-center justify-center shrink-0 group-hover:bg-(--primary-background) group-hover:text-white transition-colors duration-300">
                                                <IconComp className="w-5 h-5" />
                                            </div>
                                            <h3 className="text-base sm:text-lg font-bold text-gray-900 font-play leading-snug group-hover:text-(--text-brand) transition-colors duration-200">
                                                {feature.title}
                                            </h3>
                                        </div>

                                        {/* Description */}
                                        <p className="text-gray-600 font-opensans text-sm leading-relaxed pl-12.5">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
}
