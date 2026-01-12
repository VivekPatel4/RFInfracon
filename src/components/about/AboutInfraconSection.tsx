import React from 'react';
import Image from 'next/image';

export default function AboutSection() {
    return (
        <section className="bg-white py-[70px] px-4 lg:px-[125px] relative bg-[url('/About/Factory-Infracon-bg.png')] bg-cover bg-center bg-no-repeat">
            <div className="Container mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Left Content */}
                    <div className="space-y-3">
                        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
                            About <span className="text-[var(--text-brand)]">Ridhish Factory Infracon</span>
                        </h2>

                        <p className="text-black text-lg mb-6">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        </p>

                        <p className="text-[#333333] leading-relaxed text-lg max-w-xl">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.
                            Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna.
                            Vivamus ac justo id sapien fermentum pretium.
                        </p>

                        <ul className="space-y-3 mt-8">
                            <li className="flex items-start">
                                <span className="text-black mr-3 text-xl">•</span>
                                <span className="text-[#333333] font-medium text-lg">Industry-leading expertise</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-black mr-3 text-xl">•</span>
                                <span className="text-[#333333] font-medium text-lg">Cost-effective solutions</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-black mr-3 text-xl">•</span>
                                <span className="text-[#333333] font-medium text-lg">Quality assured materials</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-black mr-3 text-xl">•</span>
                                <span className="text-[#333333] font-medium text-lg">On-time project delivery</span>
                            </li>
                        </ul>
                    </div>

                    {/* Right Image */}
                    <div className="relative">
                        {/* Decorative Frame */}
                        <div className="absolute -top-6 -left-6 w-[149px] h-[139px] rounded-[19px] border border-[#BA2028]"></div>

                        <div className="relative w-[495px] h-[442px] rounded-[30px] overflow-hidden">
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