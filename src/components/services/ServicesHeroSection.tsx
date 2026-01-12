import React from 'react';
import Image from 'next/image';

export default function ServicesHeroSection() {
    return (
        <section
            className="w-full bg-cover bg-center bg-no-repeat relative bg-[url('/Service/Services-bg.jpg')]"
        >
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(266.21deg,rgba(0,0,0,0)_1.21%,rgba(0,0,0,0.76)_97.59%)]"></div>

            {/* Left Gradient */}
            <div className="absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(268.95deg,rgba(0,0,0,0)_0.72%,#000000_97.87%)]"></div>

            <div className="relative h-auto min-h-[20rem] sm:min-h-[25rem] md:min-h-[30rem] lg:h-[38.4375rem] w-full py-8 sm:py-12 md:py-16">
                <div className="w-full max-w-screen-2xl mx-auto">
                    <div className="flex flex-col gap-3 sm:gap-4 lg:gap-5">
                        {/* Breadcrumb */}
                        <div className="flex items-baseline gap-1">
                            <div className="w-16 sm:w-20 md:w-24 lg:w-40 h-[0.0625rem] bg-[var(--text-brand)]"></div>
                            <h2 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold leading-relaxed text-[var(--text-brand)] whitespace-nowrap">
                                OUR SERVICES
                            </h2>
                        </div>

                        {/* Main Title */}
                        <div className="ml-16 sm:ml-20 md:ml-24 lg:ml-40">
                            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white mb-3 sm:mb-4 md:mb-2 max-w-full md:max-w-[80%] lg:max-w-[60%]">
                                Comprehensive Industrial <br />
                                <span className="text-[var(--text-brand)]">Construction Solutions</span>
                            </h1>
                            <p className="text-xs sm:text-sm md:text-base lg:text-lg font-normal leading-relaxed text-[var(--bg-quaternary)] max-w-full sm:max-w-[90%] md:max-w-[70%] lg:max-w-[50.75rem]">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
