import React from 'react';
import Image from 'next/image';

interface ServiceStep {
    step: number;
    icon: string;
    title: string;
    description: string;
}

interface HowWeServeProps {
    industryName: string;
    subtitle: string;
    steps: ServiceStep[];
}

const HowWeServeSection: React.FC<HowWeServeProps> = ({ industryName, subtitle, steps }) => {
    return (
        <section className="w-full bg-cover bg-center bg-no-repeat py-12 sm:py-16 lg:py-20" style={{ backgroundImage: "url('/industrial-served/details-Manufacturing-bg.png')" }}>
            <div className="w-full max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12 sm:mb-16 space-y-4">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#000000]">
                        How We Serve the {industryName} Industry
                    </h2>
                    <p className="text-base sm:text-lg text-[#000000] max-w-3xl mx-auto">
                        {subtitle}
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {steps.map((step) => (
                        <div
                            key={step.step}
                            className="w-full h-[16.25rem] bg-white rounded-[1.25rem] border-[0.5px] border-[#00000080] p-6 flex flex-col items-center text-center space-y-4"
                        >
                            {/* Icon */}
                            <div className="w-17.5 h-17.5 rounded-full bg-[#BA20281A] flex items-center justify-center">
                                <Image
                                    src={step.icon}
                                    alt={step.title}
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                />
                            </div>

                            {/* Step Number */}
                            <p className="text-sm text-[#666666] font-medium">Step {step.step}</p>

                            {/* Title */}
                            <h3 className="text-lg sm:text-xl font-bold text-[#000000]">
                                {step.title}
                            </h3>

                            {/* Description */}
                            <p className="text-sm text-[#666666] leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowWeServeSection;
