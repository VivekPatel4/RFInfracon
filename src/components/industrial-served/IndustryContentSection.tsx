import React from 'react';
import Image from 'next/image';

interface IndustryContentSectionProps {
    title: string;
    description: string;
    image: string;
}

const IndustryContentSection: React.FC<IndustryContentSectionProps> = ({ title, description, image }) => {
    return (
        <section className="w-full bg-(--primary-foreground) py-12 sm:py-16 lg:py-20">
            <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
                    {/* Left Content */}
                    <div className="w-full lg:w-1/2 space-y-6">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-(--text-primary) leading-tight">
                            {title}
                        </h2>
                        <p className="text-base font-opensans sm:text-lg text-(--text-primary) leading-relaxed max-w-[540px]">
                            {description}
                        </p>
                    </div>

                    {/* Right Image */}
                    <div className="w-full lg:w-1/2">
                        <div className="relative w-full h-72 sm:h-88 lg:w-166 lg:h-110 rounded-[1.875rem] overflow-hidden">
                            <Image
                                src={image}
                                alt={title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IndustryContentSection;
