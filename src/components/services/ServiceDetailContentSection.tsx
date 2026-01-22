"use client"
import React, { useState } from 'react';
import Image from 'next/image';

interface ServiceDetailContentProps {
    serviceName: string;
    description: string;
    images: string[];
}

const ServiceDetailContentSection: React.FC<ServiceDetailContentProps> = ({
    serviceName,
    description,
    images
}) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    return (
        <section className="w-full bg-cover bg-center bg-no-repeat py-8 sm:py-12 md:py-16 lg:py-17.5" style={{ backgroundImage: "url('/Service/Service-details-bg.png')" }}>
            <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Image Gallery and Description */}
                <div className="flex flex-col xl:flex-row gap-6 sm:gap-8 xl:gap-17.5 items-start mb-12 sm:mb-16">
                    {/* Image Gallery */}
                    <div className="w-full xl:w-1/2 relative">
                        {/* Decorative Frame - Desktop only */}
                        <div className="hidden xl:block absolute right-[-8px] top-[-8px] w-158 h-128 border border-[#CFCFCF] rounded-[3.125rem] z-0"></div>

                        {/* Main Image */}
                        <div className="relative w-full h-64 sm:h-80 md:h-100 lg:h-112 xl:w-154 xl:h-124 rounded-2xl sm:rounded-3xl xl:rounded-[3.125rem] overflow-hidden z-10">
                            <Image
                                src={images[currentImageIndex]}
                                alt={`${serviceName} - Image ${currentImageIndex + 1}`}
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Pagination Dots */}
                        <div className="flex justify-center items-center gap-2 mt-4 sm:mt-6 z-10 relative xl:absolute xl:bottom-[-45] xl:left-1/2 xl:transform xl:-translate-x-1/2">
                            {images.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentImageIndex(index)}
                                    className={`hover:cursor-pointer rounded-full transition-all duration-300 ${index === currentImageIndex
                                        ? 'bg-(--primary-background) w-4 h-4 sm:w-5 sm:h-5'
                                        : 'bg-[#D9D9D9] w-3 h-3 sm:w-4 sm:h-4'
                                        }`}
                                    aria-label={`Go to image ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <div className="w-full space-y-4 sm:space-y-6">
                        <div className="space-y-3 sm:space-y-4">
                            <p className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed max-w-full sm:max-w-[560px] mx-auto">
                                {description}
                            </p>
                            <p className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed max-w-full sm:max-w-[560px] mx-auto">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur elit. Nulla facilisi. Suspendisse potenti. Sed id nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Divider Line - Full Width */}
            <div className="w-full border-t-[0.1px] border-(--border-secondary) mb-6 sm:mb-8 mt-12 sm:mt-16 xl:mt-19"></div>

            {/* Service Title and Full Description */}
            <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center space-y-3 sm:space-y-4.5">
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-(--text-primary)">
                        {serviceName}
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed max-w-full sm:max-w-3xl lg:max-w-5xl mx-auto">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ServiceDetailContentSection;
