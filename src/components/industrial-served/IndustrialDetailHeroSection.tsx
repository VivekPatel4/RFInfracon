import React from 'react';

interface IndustrialDetailHeroProps {
    industryName: string;
    description: string;
}

const IndustrialDetailHeroSection: React.FC<IndustrialDetailHeroProps> = ({ industryName, description }) => {
    return (
        <section className="w-full bg-cover bg-center bg-no-repeat bg-[url('/industrial-served/Industries-Served-details-hero-bg.png')] relative">
            <div className="h-auto min-h-[23rem] w-full py-16">
                <div className="w-full max-w-screen-2xl mx-auto">
                    <div className="flex flex-col gap-4 lg:gap-2">
                        {/* Breadcrumb */}
                        <div className="flex items-baseline gap-1">
                            <div className="w-20 sm:w-24 md:w-40 h-px bg-[var(--primary-background)] border border-[var(--text-brand)]"></div>
                            <h2 className="text-sm sm:text-base md:text-lg font-bold leading-relaxed text-[var(--text-brand)] -ml-0.5">
                                INDUSTRIES SERVED
                            </h2>
                        </div>

                        {/* Main Title */}
                        <div className="ml-20 sm:ml-24 md:ml-40">
                            <h1 className="text-2xl sm:text-4xl md:text-5xl max-w-[90%] md:max-w-[80%] lg:max-w-[60%] font-bold leading-tight mb-4 md:mb-5">
                                <span className="text-[var(--text-brand)]">{industryName} </span>
                                <span className="text-[var(--text-white)]">Industries</span>
                            </h1>
                            <p className="text-sm sm:text-base md:text-lg font-normal leading-relaxed text-[#DBDBDB] max-w-[90%] md:max-w-[70%] lg:max-w-[50%]">
                                {description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IndustrialDetailHeroSection;
