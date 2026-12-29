import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IoMdArrowForward } from "react-icons/io";
import { HiCheckCircle } from "react-icons/hi";

const industryExperience = [
    "Manufacturing and engineering units",
    "Warehousing and logistics facilities",
    "Pharmaceutical and chemical industries",
    "Food and agro-processing businesses",
    "Renewable energy companies",
    "Fabrication and heavy engineering operations",
];

const AboutSection = () => {
    return (
        <section
            aria-label="Engineering-Led PEB & Industrial Construction Across Gujarat"
            className="relative w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-(--primary-foreground) overflow-hidden"
        >
            {/* Background Image */}
            <div className="absolute left-0 bottom-0 w-full h-full pointer-events-none opacity-40">
                <Image
                    src="/home/About-bg.png"
                    alt="Industrial Construction Background"
                    fill
                    className="object-cover"
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10">
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-16 items-start">

                    {/* Left Side: Eyebrow + H2 Title + Lead Description + CTA Box */}
                    <div className="xl:col-span-5 flex flex-col justify-between space-y-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--bg-brand-soft) text-(--text-brand) text-xs sm:text-sm font-semibold mb-4 tracking-wide uppercase font-play w-fit">
                                <span className="w-2 h-2 rounded-full bg-(--primary-background) animate-pulse" />
                                About Ridhish Factory Infracon
                            </div>

                            <h2 className="text-(--text-secondary) font-bold text-2xl sm:text-3xl md:text-4xl xl:text-[40px] leading-tight sm:leading-[1.25] tracking-tight font-play animate-slideInLeft mb-5">
                                Engineering-Led <span className="text-(--text-brand)">PEB & Industrial Construction</span> Across Gujarat
                            </h2>

                            <p className="text-gray-800 font-opensans text-base sm:text-lg leading-relaxed text-left md:text-justify">
                                Ridhish Factory Infracon provides PEB and industrial construction solutions in Gujarat for businesses planning new factories, warehouses, manufacturing facilities, and industrial expansions.
                            </p>
                        </div>

                        {/* Ahmedabad Partner Query & CTA Box */}
                        <div className="p-6 bg-white rounded-2xl border border-gray-200/90 shadow-sm space-y-3">
                            <p className="text-sm font-bold text-gray-800 font-play">
                                Looking specifically for a project partner in Ahmedabad?
                            </p>
                            <div>
                                <Link
                                    href="/service-location/ahmedabad/peb-structure-manufacturer"
                                    className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-(--primary-background) hover:bg-[#901f23] text-white font-play font-bold text-sm uppercase tracking-wider rounded-lg shadow-md hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 w-full sm:w-auto"
                                >
                                    <span>Explore PEB projects in Ahmedabad</span>
                                    <IoMdArrowForward className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Detailed Workflow, Experience Grid & Planning Factors */}
                    <div className="xl:col-span-7 flex flex-col space-y-6 text-gray-700 font-opensans text-base sm:text-lg leading-relaxed sm:leading-8">

                        <p className="text-gray-600 text-left md:text-justify">
                            Our strength lies in bringing structural engineering, PEB fabrication, civil construction, and site execution into a coordinated project workflow. Instead of managing disconnected vendors for different stages of construction, clients can work with a project team focused on structural compatibility, execution sequencing, and overall project requirements.
                        </p>

                        {/* Experience Grid */}
                        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-gray-200/90 shadow-sm">
                            <h3 className="text-base sm:text-lg font-bold text-gray-900 font-play mb-3.5">
                                Our experience includes projects for:
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                                {industryExperience.map((item, index) => (
                                    <div key={index} className="flex items-center gap-2.5">
                                        <HiCheckCircle className="w-5 h-5 text-(--primary-background) shrink-0" />
                                        <span className="text-sm sm:text-base text-gray-800 font-medium font-opensans">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <p className="text-gray-600 text-left md:text-justify">
                            Every industrial building is planned around practical factors such as clear span, building height, structural loads, machinery requirements, material movement, ventilation, future expansion, and project timeline.
                        </p>

                        <p className="text-gray-600 text-left md:text-justify">
                            Based in Gujarat and serving Ahmedabad and major industrial belts across the state, RF Infra supports projects from structural planning and steel fabrication through civil coordination and site execution.
                        </p>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutSection;
