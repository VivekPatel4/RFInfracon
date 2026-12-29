import React from "react";
import Link from "next/link";
import { IoMdArrowForward } from "react-icons/io";
import { HiCheckCircle } from "react-icons/hi";

const projectHighlights = [
    "100+ Industrial Projects Delivered",
    "In-House Steel Fabrication Capability",
    "PEB + Civil + Industrial EPC Coordination",
];

const PebManufacturerSection = () => {
    return (
        <section 
            aria-label="PEB Manufacturer in Gujarat"
            className="relative w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-white border-b border-gray-100 overflow-hidden"
        >
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-(--bg-brand-soft)/30 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gray-50 rounded-full blur-2xl pointer-events-none -ml-20 -mb-20" />

            <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10">
                {/* Header & Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    
                    {/* Left Column: H1 Heading & Project Highlights Card */}
                    <div className="lg:col-span-6 flex flex-col justify-between">
                        <div>
                            {/* Eyebrow badge */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--bg-brand-soft) text-(--text-brand) text-xs sm:text-sm font-semibold mb-4 tracking-wide uppercase font-play">
                                <span className="w-2 h-2 rounded-full bg-(--primary-background) animate-pulse" />
                                Engineering-Led PEB Solutions
                            </div>

                            {/* H1 SEO Main Heading for Home Page */}
                            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[42px] font-bold text-(--text-secondary) leading-[1.2] tracking-tight font-play mb-6">
                                PEB Manufacturer in <span className="text-(--text-brand)">Gujarat</span> for Industrial Buildings & <span className="text-(--text-brand)">Turnkey Projects</span>
                            </h1>

                            {/* Project Highlights Box */}
                            <div className="mt-8 p-6 sm:p-7 rounded-2xl bg-[#fafafa] border border-gray-200/90 shadow-sm">
                                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-(--text-brand) font-play mb-4">
                                    PROJECT HIGHLIGHTS
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                                    {projectHighlights.map((highlight, index) => (
                                        <div key={index} className="flex items-start gap-2.5">
                                            <HiCheckCircle className="w-5 h-5 text-(--primary-background) shrink-0 mt-0.5" />
                                            <span className="text-sm font-medium text-gray-800 font-opensans leading-snug">
                                                {highlight}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Paragraph Content & CTA Button */}
                    <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                        <div className="space-y-4 text-gray-700 font-opensans text-base sm:text-lg leading-relaxed sm:leading-8 text-left md:text-justify">
                            <p>
                                Ridhish Factory Infracon is an engineering-led PEB manufacturer in Gujarat, delivering pre-engineered industrial buildings, factory sheds, warehouses, and integrated industrial construction projects across Ahmedabad and major industrial regions of Gujarat.
                            </p>

                            <p className="text-gray-600">
                                From structural design and engineering to steel fabrication, civil works and on-site erection, our team coordinates critical project activities under one execution framework to help manufacturers achieve better quality control, faster project progress, and predictable delivery.
                            </p>

                            <p className="text-gray-600">
                                We work with manufacturing companies, warehouse developers, engineering industries and growing businesses across Ahmedabad, Sanand, Changodar, Vatva GIDC, Naroda GIDC, Bavla, Dahej, Vapi, Vadodara, Rajkot, Mehsana and other industrial locations in Gujarat.
                            </p>
                        </div>

                        {/* Call to Action Button */}
                        <div className="pt-4">
                            <Link 
                                href="/contact-us"
                                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-(--primary-background) hover:bg-[#901f23] text-white font-play font-bold text-base uppercase tracking-wider rounded-lg shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 w-full sm:w-auto"
                            >
                                <span>Get Project Estimate</span>
                                <IoMdArrowForward className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default PebManufacturerSection;
