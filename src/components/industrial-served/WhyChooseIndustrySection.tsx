import React from 'react';
import Image from 'next/image';

interface Benefit {
    text: string;
}

interface WhyChooseIndustryProps {
    industryName: string;
    subtitle: string;
    benefits: Benefit[];
}

const WhyChooseIndustrySection: React.FC<WhyChooseIndustryProps> = ({ industryName, subtitle, benefits }) => {
    return (
        <section className="w-full px-4 py-8 lg:px-12 lg:py-12">
            <div className="w-full max-w-screen-2xl mx-auto relative">
                {/* Background Container with Images */}
                <div className="relative bg-(--primary-background) rounded-[30px] overflow-hidden">
                    {/* Background Images */}
                    <div className="absolute inset-0 flex">
                        {/* Left Image */}
                        <div className="relative w-1/2 h-full">
                            <Image
                                src="/home/Ready-to-Start-bg.png"
                                alt="Background Left"
                                fill
                                className="w-full h-full object-cover opacity-[0.17]"
                            />
                        </div>
                        {/* Right Image */}
                        <div className="relative w-1/2 h-full">
                            <Image
                                src="/home/Ready-to-Start-bg.png"
                                alt="Background Right"
                                fill
                                className="w-full h-full object-cover opacity-[0.17]"
                            />
                        </div>
                    </div>

                    {/* Content Overlay */}
                    <div className="relative z-10 px-4 sm:px-6 lg:px-14 py-12 lg:py-14">
                        {/* Header */}
                        <div className="text-center mb-12 sm:mb-16 space-y-4">
                            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-(--text-white) font-play leading-tight">
                                Why Choose RF Infracon for {industryName}
                            </h2>
                            <p className="text-base font-opensans lg:text-lg text-(--text-white) leading-relaxed max-w-5xl mx-auto">
                                {subtitle}
                            </p>
                        </div>

                        {/* Benefits Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                            {benefits.map((benefit, index) => (
                                <div
                                    key={index}
                                    className="w-full bg-(--primary-foreground) rounded-lg border border-(--border-secondary) p-3 md:py-6 md:px-5 flex items-center gap-3"
                                >
                                    {/* Check Icon */}
                                    <div className='flex items-start gap-3'>
                                        <div className="shrink-0">
                                            <Image
                                                src="/Service/service-true-icon.png"
                                                alt="Check"
                                                width={24}
                                                height={24}
                                                className="w-6 h-6"
                                            />
                                        </div>
                                        {/* Text */}
                                        <p className="text-sm sm:text-base font-opensans text-(--text-primary) leading-relaxed">
                                            {benefit.text}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseIndustrySection;
