import React from 'react';
import Image from 'next/image';

export default function AboutSection() {
    return (
        <section className="bg-white py-12 sm:py-16 md:py-[4.375rem] px-4 sm:px-6 md:px-8 lg:px-[7.8125rem] relative bg-[url('/About/Factory-Infracon-bg.png')] bg-cover bg-center bg-no-repeat">
            <div className="Container mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
                    {/* Left Content */}
                    <div className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                            About <span className="text-[var(--text-brand)]">Ridhish Factory Infracon</span>
                        </h2>

                        <p className="text-black text-base sm:text-lg mb-4 sm:mb-6">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        </p>

                        <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base md:text-lg max-w-full md:max-w-xl">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.
                            Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna.
                            Vivamus ac justo id sapien fermentum pretium.
                        </p>

                        <ul className="space-y-2 sm:space-y-3 mt-6 sm:mt-8">
                            <li className="flex items-start">
                                <span className="text-black mr-2 sm:mr-3 text-lg sm:text-xl">•</span>
                                <span className="text-[var(--text-secondary)] font-medium text-sm sm:text-base md:text-lg">Industry-leading expertise</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-black mr-2 sm:mr-3 text-lg sm:text-xl">•</span>
                                <span className="text-[var(--text-secondary)] font-medium text-sm sm:text-base md:text-lg">Cost-effective solutions</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-black mr-2 sm:mr-3 text-lg sm:text-xl">•</span>
                                <span className="text-[var(--text-secondary)] font-medium text-sm sm:text-base md:text-lg">Quality assured materials</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-black mr-2 sm:mr-3 text-lg sm:text-xl">•</span>
                                <span className="text-[var(--text-secondary)] font-medium text-sm sm:text-base md:text-lg">On-time project delivery</span>
                            </li>
                        </ul>
                    </div>

                    {/* Right Image */}
                    <div className="relative w-full flex justify-center lg:justify-start">
                        {/* Decorative Frame */}
                        <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 w-[6.25rem] h-[5.8125rem] sm:w-[9.3125rem] sm:h-[8.6875rem] rounded-[1.1875rem] border border-[#BA2028]"></div>

                        <div className="relative w-full max-w-[21.875rem] h-[19.375rem] sm:max-w-[25rem] sm:h-[22.5rem] md:max-w-[28.125rem] md:h-[25rem] lg:w-[30.9375rem] lg:h-[27.625rem] rounded-[1.25rem] sm:rounded-[1.875rem] overflow-hidden">
                            <Image
                                src="/About/Factory-Infracon.jpg"
                                alt="Steel Factory Structure"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}