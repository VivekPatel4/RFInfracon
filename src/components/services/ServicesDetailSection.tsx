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
            <div className="w-full max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="space-y-16 sm:space-y-20 lg:space-y-24">
                    {services.map((service, index) => {
                        const isEven = index % 2 === 0;

                        return (
                            <div
                                key={service.id}
                                className={`flex flex-col ${isEven ? 'xl:flex-row-reverse' : 'xl:flex-row'} gap-8 xl:gap-10 items-center`}
                            >
                                {/* Image */}
                                <div className="w-full xl:w-1/2 relative">
                                    {/* Decorative Frame - Only visible on desktop */}
                                    <div className="hidden xl:block absolute -bottom-5 left-5 w-[32.9375rem] h-[25.0625rem] border-2 border-[#BA2028] rounded-[0.625rem] z-0"></div>

                                    {/* Main Image */}
                                    <div className="relative w-full h-[18.75rem] sm:h-[22.5rem] lg:h-[25rem] xl:w-[32.9375rem] xl:h-[25.0625rem] rounded-[0.625rem] border-2 border-[#BA2028] overflow-hidden z-10">
                                        <Image
                                            src={service.image}
                                            alt={service.title}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="w-full xl:w-1/2 space-y-4 sm:space-y-4.5">
                                    {/* Icon & Title */}
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 sm:w-15 sm:h-15 bg-[#BA202826] rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Image
                                                src={service.icon}
                                                alt={`${service.title} icon`}
                                                width={37}
                                                height={47}
                                                className="w-6 h-6 sm:w-8 sm:h-8"
                                            />
                                        </div>
                                        <h3 className="text-xl sm:text-2xl xl:text-2xl font-bold text-[#333333] leading-tight">
                                            {service.title}
                                        </h3>
                                    </div>

                                    {/* Description */}
                                    <p className="text-sm sm:text-base lg:text-lg text-[#5D5D5D] leading-relaxed max-w-full xl:max-w-[605px]">
                                        {service.description}
                                    </p>

                                    {/* Features */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                                        {service.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-3">
                                                <div className="w-4 h-4 bg-[#BA2028] rounded flex items-center justify-center">
                                                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                                                </div>
                                                <span className="text-sm sm:text-base lg:text-lg text-[#000000]">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Learn More Link */}
                                    <Link
                                        href={`/services/${service.slug}`}
                                        className="inline-flex items-center gap-2 text-[#BA2028] font-semibold text-sm sm:text-lg hover:gap-3 transition-all duration-300"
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
