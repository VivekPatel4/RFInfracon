import React from 'react';
import { Check } from 'lucide-react';
import Image from 'next/image';

interface WhyChooseSectionProps {
    serviceName: string;
    benefits: string[];
}

const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({ serviceName, benefits }) => {
    return (
        <section className="w-full bg-[#EFEDED] min-h-80 sm:min-h-100 lg:min-h-128 py-8 sm:py-12 md:py-16 lg:py-20 relative overflow-hidden flex items-center">
            {/* Left Pattern */}
            <div className="absolute left-0 top-0 w-[200px] h-[180px] sm:w-[300px] sm:h-[250px] lg:w-[400px] lg:h-[350px]">
                <Image
                    src="/home/What-We-Do-bg-2.png"
                    alt="Pattern"
                    fill
                    className="object-cover object-top"
                />
            </div>

            {/* Right Pattern */}
            <div className="absolute right-0 bottom-0 w-[200px] h-[180px] sm:w-[300px] sm:h-[250px] lg:w-[400px] lg:h-[350px]">
                <Image
                    src="/Service/service-bottom-bg.png"
                    alt="Pattern"
                    fill
                    className="object-cover object-bottom"
                />
            </div>

            <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex justify-center">
                <div className="space-y-4 sm:space-y-6 lg:space-y-8 max-w-4xl w-full">
                    {/* Badge */}
                    <div className="flex items-center">
                        <span className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#3333332E] text-(--text-primary) text-xs sm:text-base lg:text-lg rounded-full">
                            Benefits
                        </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-(--text-primary) max-w-4xl">
                        Why Choose {serviceName}?
                    </h2>

                    {/* Benefits List */}
                    <div className="max-w-3xl space-y-3 sm:space-y-3.5">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="flex items-start gap-2 sm:gap-4 lg:gap-6">
                                <div className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 flex items-center justify-center shrink-0 mt-0.5">
                                    <Image
                                        src="/Service/service-true-icon.png"
                                        alt="Check"
                                        width={28}
                                        height={28}
                                        className="w-full h-full"
                                    />
                                </div>
                                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-(--text-primary) leading-relaxed">
                                    {benefit}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseSection;
