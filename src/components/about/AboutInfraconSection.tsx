import React from 'react';
import Image from 'next/image';

export default function AboutSection() {
    return (
        <section className="bg-(--primary-foreground) py-12 sm:py-16 md:py-16 px-4 sm:px-6 md:px-8 lg:px-32 relative bg-[url('/About/Factory-Infracon-bg.png')] bg-cover bg-center bg-no-repeat">
            <div className='flex items-center justify-center'>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
                    {/* Left Content */}
                    <div className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
                            About <span className="text-(--text-brand)">Ridhish Factory Infracon</span>
                        </h2>

                        <p className="text-black font-opensans sm:text-lg mb-4 sm:mb-6">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        </p>

                        <p className="text-(--text-secondary) font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full md:max-w-xl">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.
                            Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna.
                            Vivamus ac justo id sapien fermentum pretium.
                        </p>

                        <ul className="space-y-2 sm:space-y-3 mt-6 sm:mt-8">
                            <li className="flex items-start">
                                <span className="text-black mr-2 sm:mr-3 text-lg sm:text-xl">•</span>
                                <span className="text-(--text-secondary) font-opensans font-medium text-sm sm:text-base md:text-lg">Industry-leading expertise</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-black mr-2 sm:mr-3 text-lg sm:text-xl">•</span>
                                <span className="text-(--text-secondary) font-opensans font-medium text-sm sm:text-base md:text-lg">Cost-effective solutions</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-black mr-2 sm:mr-3 text-lg sm:text-xl">•</span>
                                <span className="text-(--text-secondary) font-opensans font-medium text-sm sm:text-base md:text-lg">Quality assured materials</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-black mr-2 sm:mr-3 text-lg sm:text-xl">•</span>
                                <span className="text-(--text-secondary) font-opensans font-medium text-sm sm:text-base md:text-lg">On-time project delivery</span>
                            </li>
                        </ul>
                    </div>

                    {/* Right Image */}
                    <div className="relative w-full flex justify-center lg:justify-start">
                        <div className="relative group w-full max-w-sm h-80 sm:max-w-md sm:h-96 md:max-w-lg md:h-112 lg:w-xl lg:h-120">
                            {/* Decorative Frame */}
                            <div className="absolute z-10 -top-4 -left-4 sm:-top-6 sm:-left-6 w-24 h-24 sm:w-36 sm:h-36 rounded-[20px] border border-(--border-brand) transition-all duration-500 ease-in-out group-hover:-top-2 group-hover:-left-2 group-hover:w-[calc(100%+1rem)] group-hover:h-[calc(100%+1rem)] sm:group-hover:-top-3 sm:group-hover:-left-3 sm:group-hover:w-[calc(100%+1.5rem)] sm:group-hover:h-[calc(100%+1.5rem)] group-hover:rounded-[20px] sm:group-hover:rounded-[30px]"></div>
                            <div className="relative w-full h-full rounded-[20px] sm:rounded-[1.875rem] overflow-hidden z-40">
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
            </div>
        </section>
    );
}