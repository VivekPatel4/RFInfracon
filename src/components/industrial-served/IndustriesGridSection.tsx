import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';

interface IndustryCard {
    id: number;
    slug: string;
    icon: string;
    projectCount: string;
    title: string;
    description: string;
    features: string[];
    image: string;
}

const IndustriesGridSection: React.FC = () => {
    const industries: IndustryCard[] = [
        {
            id: 1,
            slug: 'manufacturing-industries',
            icon: '/home/Services-icon.svg',
            projectCount: '15+',
            title: 'Manufacturing Industries',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'Quick installation',
                'Long service life'
            ],
            image: '/industrial-served/manufacturing.png'
        },
        {
            id: 2,
            slug: 'warehousing-logistics',
            icon: '/home/Services-icon.svg',
            projectCount: '15+',
            title: 'Warehousing & Logistics',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'Quick installation',
                'Long service life'
            ],
            image: '/industrial-served/warehousing.jpg'
        },
        {
            id: 3,
            slug: 'pharma-chemical',
            icon: '/home/Services-icon.svg',
            projectCount: '15+',
            title: 'Pharma & Chemical',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'Quick installation',
                'Long service life'
            ],
            image: '/industrial-served/pharma.png'
        },
        {
            id: 4,
            slug: 'agriculture-cold-storage',
            icon: '/home/Services-icon.svg',
            projectCount: '15+',
            title: 'Agriculture & Cold Storage',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'Quick installation',
                'Long service life'
            ],
            image: '/industrial-served/agriculture.png'
        },
        {
            id: 5,
            slug: 'textile-garments',
            icon: '/home/Services-icon.svg',
            projectCount: '15+',
            title: 'Textile & Garments',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'Quick installation',
                'Long service life'
            ],
            image: '/industrial-served/Textile.png'
        },
        {
            id: 6,
            slug: 'automotive-workshops',
            icon: '/home/Services-icon.svg',
            projectCount: '15+',
            title: 'Automotive Workshops',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'Quick installation',
                'Long service life'
            ],
            image: '/industrial-served/automotive.png'
        },
        {
            id: 7,
            slug: 'fabrication-engineering',
            icon: '/home/Services-icon.svg',
            projectCount: '15+',
            title: 'Fabrication & Engineering Units',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'Quick installation',
                'Long service life'
            ],
            image: '/industrial-served/Fabrication.png'
        },
        {
            id: 8,
            slug: 'food-processing',
            icon: '/home/Services-icon.svg',
            projectCount: '15+',
            title: 'Food Processing',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing.',
            features: [
                'Custom design and engineering',
                'Quick installation',
                'Long service life'
            ],
            image: '/industrial-served/Food.png'
        }
    ];

    return (
        <section
            className="w-full bg-cover bg-center bg-no-repeat py-8 sm:py-12 md:py-16 lg:py-20"
            style={{ backgroundImage: "url('/industrial-served/bg.png')" }}
        >
            <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
                    {industries.map((industry) => (
                        <div
                            key={industry.id}
                            className="w-full h-auto min-h-80 sm:min-h-88 lg:h-92 bg-[#FBF4F4] rounded-lg border-[0.5px] border-(--text-primary) flex flex-col lg:flex-row overflow-hidden"
                        >
                            {/* Left Content */}
                            <div className="flex-1 p-4 sm:p-5 lg:p-3 flex flex-col justify-between gap-4 sm:gap-5 lg:gap-0">
                                {/* Header */}
                                <div className="space-y-3">
                                    {/* Icon and Count */}
                                    <div className="flex items-center gap-2 sm:gap-2.5">
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-15 lg:h-16 bg-[#BA202826] rounded-[3px] p-2 sm:p-2.5 flex items-center justify-center">
                                            <div className="w-6 h-5 sm:w-7 sm:h-6 lg:w-8 lg:h-16 relative">
                                                <Image
                                                    src={industry.icon}
                                                    alt={industry.title}
                                                    fill
                                                    className="object-contain"
                                                    style={{ filter: 'brightness(0) saturate(100%) invert(17%) sepia(94%) saturate(3091%) hue-rotate(346deg) brightness(91%) contrast(94%)' }}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-lg sm:text-xl lg:text-2xl font-bold text-(--text-primary)">{industry.projectCount}</p>
                                            <p className="text-xs sm:text-xs text-(--text-primary)">Projects Completed</p>
                                        </div>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-(--text-secondary)">
                                        {industry.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-xs md:text-md lg:text-base line-clamp-2 font-opensans text-(--text-muted) leading-relaxed">
                                        {industry.description}
                                    </p>
                                </div>

                                {/* Features */}
                                <div className="space-y-1.5 sm:space-y-2">
                                    {industry.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2 sm:gap-2.5">
                                            <div className="w-4 h-4 sm:w-4.5 sm:h-4.5 bg-(--primary-background) rounded flex items-center justify-center shrink-0">
                                                <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-(--text-white)" strokeWidth={3} />
                                            </div>
                                            <span className="text-xs sm:text-sm md:text-base lg:text-lg text-(--text-primary)">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Explore Link */}
                                <div>
                                    <Link suppressHydrationWarning href={`/industrial-served/${industry.slug}`} className=" text-(--text-brand) font-semibold text-sm sm:text-base lg:text-lg hover:underline inline-flex items-center gap-1">
                                        Explore →
                                    </Link>
                                </div>
                            </div>

                            {/* Right Image */}
                            <div className="w-full h-48 sm:h-56 md:h-64 lg:w-[17.9617rem] lg:h-full relative border-t-[0.5px] lg:border-t-0 lg:border-l-[0.5px] border-(--text-primary) shrink-0 rounded-b-[0.625rem] lg:rounded-b-none lg:rounded-r-[0.625rem] overflow-hidden">
                                <Image
                                    src={industry.image}
                                    alt={industry.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustriesGridSection;
