import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';

interface ServiceDetail {
    id: number;
    title: string;
    description: string;
    features: string[];
    image: string;
    icon: string;
    slug: string;
}

export default function ServicesDetailSection() {

    const services: ServiceDetail[] = [
        {
            id: 1,
            title: 'PEB Steel Buildings',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'High-grade steel materials',
                'Quick installation',
                'Weather-resistant coatings',
                'Long service life'
            ],
            image: '/Service/service-1.png',
            icon: '/home/Services-icon.svg',
            slug: 'peb-steel-buildings'
        },
        {
            id: 2,
            title: 'Industrial Shed Construction',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Heavy-duty structure',
                'Clear span options',
                'Clear span options',
                'Ventilation systems',
                'Crane runway support'
            ],
            image: '/Service/service-2.png',
            icon: '/home/Services-icon.svg',
            slug: 'industrial-shed-construction'
        },
        {
            id: 3,
            title: 'Warehouse Construction',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'High-grade steel materials',
                'Quick installation',
                'Weather-resistant coatings',
                'Long service life'
            ],
            image: '/Service/service-3.png',
            icon: '/home/Services-icon.svg',
            slug: 'warehouse-construction'
        },
        {
            id: 4,
            title: 'Civil Construction & RCC Works',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Heavy-duty structure',
                'Clear span options',
                'Clear span options',
                'Ventilation systems',
                'Crane runway support'
            ],
            image: '/Service/service-4.png',
            icon: '/home/Services-icon.svg',
            slug: 'civil-construction-rcc-works'
        },
        {
            id: 5,
            title: 'Turnkey Industrial EPC Projects',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'High-grade steel materials',
                'Quick installation',
                'Weather-resistant coatings',
                'Long service life'
            ],
            image: '/Service/service-5.jpg',
            icon: '/home/Services-icon.svg',
            slug: 'turnkey-industrial-epc-projects'
        },
        {
            id: 6,
            title: 'Structural Steel Fabrication',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Heavy-duty structure',
                'Clear span options',
                'Clear span options',
                'Ventilation systems',
                'Crane runway support'
            ],
            image: '/Service/service-6.png',
            icon: '/home/Services-icon.svg',
            slug: 'structural-steel-fabrication'
        },
        {
            id: 7,
            title: 'Precast Boundary Walls',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'High-grade steel materials',
                'Quick installation',
                'Weather-resistant coatings',
                'Long service life'
            ],
            image: '/Service/service-7.png',
            icon: '/home/Services-icon.svg',
            slug: 'precast-boundary-walls'
        },
        {
            id: 8,
            title: 'Prefab Building Solutions',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Heavy-duty structure',
                'Clear span options',
                'Clear span options',
                'Ventilation systems',
                'Crane runway support'
            ],
            image: '/Service/service-8.png',
            icon: '/home/Services-icon.svg',
            slug: 'prefab-building-solutions'
        }
    ];

    return (
        <section className="w-full bg-cover bg-center bg-no-repeat py-12 sm:py-16 lg:py-20" style={{ backgroundImage: "url('/Service/Services-main-bg.png')" }}>
            <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="space-y-16 sm:space-y-20 lg:space-y-24">
                    {services.map((service, index) => {
                        const isEven = index % 2 === 0;

                        return (
                            <div
                                key={service.id}
                                className={`group flex flex-col ${isEven ? 'xl:flex-row-reverse' : 'xl:flex-row'} gap-8 xl:gap-12 items-center justify-center`}
                            >
                                {/* Image */}
                                <div className="w-full xl:w-auto xl:shrink-0 relative hover-perspective">
                                    <div className="hidden xl:block absolute -bottom-5 left-5 w-130 h-100 border-2 border-(--border-brand) rounded-lg z-0"></div>
                                    <div className="relative w-full h-76 sm:h-88 lg:h-100 xl:w-130 xl:h-100 rounded-lg border-2 border-(--border-brand) overflow-hidden z-10">
                                        <Image
                                            src={service.image}
                                            alt={service.title}
                                            fill
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="w-full xl:w-auto xl:flex-1 xl:max-w-[605px] space-y-4 sm:space-y-4.5">
                                    {/* Icon & Title */}
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 sm:w-15 sm:h-15 bg-[#BA202826] rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-(--text-brand) group-hover:shadow-lg group-hover:scale-105">
                                            <Image
                                                src={service.icon}
                                                alt={`${service.title} icon`}
                                                width={37}
                                                height={47}
                                                className="w-6 h-6 sm:w-8 sm:h-8 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                                            />
                                        </div>
                                        <h3 className="text-xl sm:text-2xl xl:text-2xl font-bold text-(--text-secondary) leading-tight transition-transform duration-300 group-hover:translate-x-2">
                                            {service.title}
                                        </h3>
                                    </div>

                                    {/* Description */}
                                    <p className="text-sm font-opensans sm:text-base lg:text-lg text-(--text-muted) leading-relaxed">
                                        {service.description}
                                    </p>

                                    {/* Features */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                                        {service.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-3 group/feature transition-all duration-300 hover:translate-x-1">
                                                <div className="w-4 h-4 bg-(--primary-background) rounded flex items-center justify-center transition-colors duration-300 group-hover/feature:bg-(--text-brand)">
                                                    <Check className="w-3 h-3 text-(--text-white)" strokeWidth={3} />
                                                </div>
                                                <span className="text-sm font-opensans sm:text-base lg:text-lg text-(--text-primary) group-hover/feature:text-(--text-secondary)">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Learn More Link */}
                                    <Link
                                        href={`/services/${service.slug}`}
                                        className="inline-flex items-center gap-2 text-(--text-brand) font-semibold text-sm sm:text-lg decoration-2 underline-offset-4"
                                    >
                                        Learn More →
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
