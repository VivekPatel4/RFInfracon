'use client';
import Image from 'next/image';
import { IoCheckmarkDoneCircleSharp } from "react-icons/io5";

interface Feature {
    id: string;
    title: string;
    description: string;
}

export default function WhyChooseUsSection() {
    const leftFeatures: Feature[] = [
        {
            id: '1',
            title: 'Quality Material',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit dolor sit amet.',
        },
        {
            id: '2',
            title: 'Experienced Team',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit dolor sit amet.',
        },
        {
            id: '3',
            title: 'Certified Excellence',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit dolor sit amet.',
        },
        {
            id: '4',
            title: 'Cost Effective',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit dolor sit amet.',
        }
    ];

    const rightFeatures: Feature[] = [
        {
            id: '5',
            title: 'On-Time Delivery',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit dolor sit amet.',
        },
        {
            id: '6',
            title: 'Modern Technology',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit dolor sit amet.',
        },
        {
            id: '7',
            title: 'Customer Focus',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit dolor sit amet.',
        },
        {
            id: '8',
            title: 'Custom Solutions',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit dolor sit amet.',
        }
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
                    <div className="inline-flex px-6 py-2 bg-[#3333334D] rounded-full">
                        <span className="text-sm text-(--text-secondary) font-play uppercase tracking-wider font-semibold">
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-5xl font-bold font-play text-(--text-primary)">
                        Why Clients <span className="text-(--text-brand)">Trust Us</span>
                    </h2>
                </div>

                {/* Main Content */}
                <div className="flex flex-col xl:flex-row items-center gap-12 xl:gap-8">

                    {/* Left Features */}
                    <div className="w-full xl:w-1/3 space-y-5 animate-slideInLeft delay-200">
                        {leftFeatures.map((feature) => (
                            <div key={feature.id} className="group hover:bg-white/50 p-4 rounded-xl transition-colors duration-300">
                                <div className="flex items-center justify-start md:justify-center xl:justify-start gap-3 mb-2">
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
                                <p className="text-(--text-secondary) font-play text-lg leading-relaxed text-left md:text-center xl:text-left pl-10 md:pl-0 xl:pl-10">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>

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

                    {/* Right Features */}
                    <div className="w-full xl:w-1/3 space-y-5 animate-slideInRight delay-200">
                        {rightFeatures.map((feature) => (
                            <div key={feature.id} className="group hover:bg-white/50 p-4 rounded-xl transition-colors duration-300">
                                <div className="flex items-center justify-start md:justify-center xl:justify-start gap-3 mb-2">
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
                                <p className="text-(--text-muted) font-play text-lg leading-relaxed text-left md:text-center xl:text-left pl-10 md:pl-0 xl:pl-10">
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
