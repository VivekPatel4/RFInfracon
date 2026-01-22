import React from 'react';
import Image from 'next/image';

interface IndustryContentSectionProps {
    title: string;
    description: string;
    image: string;
}

const IndustryContentSection: React.FC<IndustryContentSectionProps> = ({ title, description, image }) => {
    return (
        <section className="w-full bg-(--primary-foreground) p-8 md:px-12 sm:py-12 lg:px-20 lg:py-16">
            <div className="w-full max-w-screen-2xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
                    {/* Left Content */}
                    <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left mx-auto lg:mx-0">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                            {title}
                        </h2>

                        <p className="text-base sm:text-lg font-opensans leading-relaxed max-w-xl mx-auto lg:mx-0">
                            {description}
                        </p>
                    </div>
                    {/* Right Image */}
                    <div className="w-full lg:w-1/2">
                        <div className="relative w-full h-72 sm:h-96 lg:h-112 rounded-3xl overflow-hidden">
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
