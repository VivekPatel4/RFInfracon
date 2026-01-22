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
            <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12 sm:mb-16 space-y-4">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-(--text-primary)">
                        How We Serve the {industryName} Industry
                    </h2>
                    <p className="text-base font-opensans sm:text-lg text-(--text-primary) max-w-3xl mx-auto">
                        {subtitle}
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {steps.map((step) => (
                        <div
                            key={step.step}
                            className="w-full h-64 bg-(--primary-foreground) rounded-[20px] border-[0.5px] border-(--border-secondary) p-6 flex flex-col items-center text-center space-y-4"
                        >
                            {/* Icon */}
                            <div className="w-16 h-16 rounded-full bg-[#BA20281A] flex items-center justify-center">
                                <Image
                                    src={step.icon}
                                    alt={step.title}
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                />
                            </div>

                            {/* Step Number */}
                            <p className="text-sm text-(--text-muted) font-medium">Step {step.step}</p>

                            {/* Title */}
                            <h3 className="text-lg sm:text-xl font-bold text-(--text-primary)">
                                {step.title}
                            </h3>

                            {/* Description */}
                            <p className="text-sm font-opensans text-(--text-muted) leading-relaxed">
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
