'use client';
import Image from 'next/image';

import Badge from '../ui/Badge';

interface Feature {
    id: string;
    title: string;
    description: string;
}

export default function WhyChooseUsSection() {
    const features: Feature[] = [
        {
            id: '1',
            title: 'In-House Design & Fabrication',
            description: 'No third-party dependency',
        },
        {
            id: '2',
            title: 'PEB + Civil Integration',
            description: 'Fewer coordination failures',
        },
        {
            id: '3',
            title: 'Industrial Compliance Expertise',
            description: 'GIDC & SEZ experience',
        },
        {
            id: '4',
            title: 'On-Time Delivery Focus',
            description: 'Structured execution planning',
        },
        {
            id: '5',
            title: 'Cost-Efficient Engineering ',
            description: 'Optimized steel consumption',
        },
        {
            id: '6',
            title: 'Safety-First Construction',
            description: 'Controlled site execution',
        },
    ];

    return (
        <section className="relative w-full bg-(--primary-foreground) overflow-hidden py-20">
            <div
                className="absolute bottom-0 left-0 w-[24rem] h-180 pointer-events-none mix-blend-multiply"
            >
                <Image
                    src="/home/building-sketch-animated.svg"
                    alt="Background Pattern"
                    fill
                    className="object-contain object-bottom"
                />
            </div>

            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-14 relative z-10">

                {/* Section Header */}
                <div className="text-center space-y-4 mb-16 animate-fadeInUp">
                    <Badge text="Why Choose Us" />
                    <h2 className="text-5xl font-bold font-play text-(--text-primary)">
                        Why Choose <span className="text-(--text-brand)">Ridhish Factory Infracon</span>
                    </h2>
                </div>

                {/* Main Content */}
                <div className="flex flex-col xl:flex-row items-center gap-12 xl:gap-8">

                    <div className="w-full xl:w-1/3 flex justify-center xl:justify-start animate-zoomIn delay-300">
                        <div className="relative w-88 h-112 bg-gray-200 rounded-[30px] overflow-hidden shadow-2xl border border-(--border-primary) hover:scale-105 transition-transform duration-500">
                            <Image
                                src="/home/worker.jpg"
                                alt="Workers"
                                fill
                                className="object-cover object-[23%_center]"
                            />
                        </div>
                    </div>
                    {/* Features Grid */}
                    <div className="w-full xl:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 animate-slideInRight delay-200">
                        {features.map((feature) => (
                            <div key={feature.id} className="group hover:bg-white/50 p-4 rounded-xl transition-colors duration-300">
                                <div className="flex items-center justify-start gap-3 mb-2">
                                    <div className="text-(--text-secondary) group-hover:text-(--text-brand) transition-colors">
                                        <Image
                                            src="/home/true-icon.svg"
                                            alt="Checkmark"
                                            width={20}
                                            height={18}
                                        />
                                    </div>
                                    <h3 className="text-lg font-bold text-(--text-secondary) font-play">
                                        {feature.title}
                                    </h3>
                                </div>
                                <p className="text-(--text-secondary) font-opensans text-lg leading-relaxed text-left pl-10 md:pl-0 xl:pl-10">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
