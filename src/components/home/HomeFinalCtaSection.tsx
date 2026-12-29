'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IoIosArrowRoundForward } from 'react-icons/io';

export default function HomeFinalCtaSection() {
    return (
        <section 
            aria-label="Final Call to Action"
            className="w-full px-4 md:px-10 py-6 sm:py-10 lg:py-14"
        >
            <div className="container mx-auto relative">
                {/* Background Container with Images */}
                <div className="relative bg-(--primary-background) rounded-[2.5rem] overflow-hidden shadow-2xl animate-zoomIn">
                    {/* Background Images Overlay */}
                    <div className="absolute inset-0 flex pointer-events-none">
                        <div className="relative w-1/2 h-full">
                            <Image
                                src="/home/Ready-to-Start-bg.png"
                                alt="Construction Background"
                                fill
                                className="w-full h-full object-cover opacity-[0.15]"
                            />
                        </div>
                        <div className="relative w-1/2 h-full">
                            <Image
                                src="/home/Ready-to-Start-bg.png"
                                alt="Construction Background"
                                fill
                                className="w-full h-full object-cover opacity-[0.15]"
                            />
                        </div>
                    </div>

                    {/* Content Overlay */}
                    <div className="relative z-10 px-6 sm:px-10 lg:px-16 py-12 sm:py-16">
                        <div className="text-center max-w-4xl mx-auto space-y-6">
                            
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bold text-white font-play leading-tight">
                                Build Your Next Industrial Facility with RF Infra
                            </h2>

                            <div className="space-y-4 text-white/95 font-opensans text-sm sm:text-base md:text-lg leading-relaxed">
                                <p>
                                    Whether you are planning a new manufacturing unit, PEB building, factory shed, warehouse, or industrial expansion, RF Infra can help you evaluate the structural and execution requirements of your project.
                                </p>

                                <p>
                                    As a PEB manufacturer in Gujarat, we combine engineering, steel fabrication, and project execution experience to support industrial developments across Ahmedabad and other major manufacturing regions of the state.
                                </p>

                                <p className="text-white/85 text-sm sm:text-base">
                                    Share your project location, approximate building area, and application with our team to start the discussion.
                                </p>
                            </div>

                            {/* CTA Button */}
                            <div className="pt-4 flex justify-center">
                                <Link
                                    href="/contact-us"
                                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white hover:bg-gray-100 text-(--primary-background) font-play font-bold text-base sm:text-lg uppercase tracking-wider rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
                                >
                                    <span>Discuss Your Industrial Project</span>
                                    <IoIosArrowRoundForward className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
