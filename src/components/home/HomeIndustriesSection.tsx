import React from "react";
import Link from "next/link";
import { IoMdArrowForward } from "react-icons/io";
import { 
    HiOutlineCog, 
    HiOutlineTruck, 
    HiOutlineBeaker, 
    HiOutlineSparkles, 
    HiOutlineSun, 
    HiOutlineCube,
    HiOutlineShieldCheck,
    HiOutlineOfficeBuilding,
    HiOutlineCloud
} from "react-icons/hi";
import Badge from "../ui/Badge";

const industriesList = [
    { title: "Engineering & Manufacturing", icon: HiOutlineCog, desc: "High-load frames, machinery foundations and optimized workflow layouts." },
    { title: "Warehousing & Logistics", icon: HiOutlineTruck, desc: "High clear-heights, multi-tier racking support and wide loading bays." },
    { title: "Pharmaceutical & Chemical", icon: HiOutlineBeaker, desc: "Cleanroom compatibility, HVAC integration and compliant structural finishes." },
    { title: "Food Processing", icon: HiOutlineSparkles, desc: "Hygienic paneling, specialized drainage and climate-controlled designs." },
    { title: "Agro & Seed Storage", icon: HiOutlineCube, desc: "Moisture-resistant, well-ventilated bulk storage and processing units." },
    { title: "Renewable Energy", icon: HiOutlineSun, desc: "Solar-ready structural roofs and green industrial production facilities." },
    { title: "Automotive & Ancillary Industries", icon: HiOutlineOfficeBuilding, desc: "Precision assembly lines, crane girders and utility distribution grids." },
    { title: "Fabrication & Heavy Engineering", icon: HiOutlineShieldCheck, desc: "Heavy crane runways, high-capacity flooring and wide clear spans." },
    { title: "Cold Storage & Temperature-Sensitive Applications", icon: HiOutlineCloud, desc: "Insulated sandwich paneling, thermal barrier seals and refrigeration docks." },
];

export default function HomeIndustriesSection() {
    return (
        <section 
            aria-label="Industrial Buildings for Different Manufacturing Requirements"
            className="relative w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-[#fbfbfb] border-b border-gray-100 overflow-hidden"
        >
            <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10">
                
                {/* Section Header */}
                <div className="text-center max-w-4xl mx-auto space-y-4 mb-12 md:mb-16 animate-fadeInUp">
                    <Badge text="Industries Served" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold font-play text-gray-900 leading-tight">
                        Industrial Buildings for Different <span className="text-(--text-brand)">Manufacturing Requirements</span>
                    </h2>
                    <p className="font-opensans text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
                        RF Infra works with industrial businesses whose building requirements vary significantly by process, equipment, and operating environment.
                    </p>
                </div>

                {/* Industries 3x3 Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-12">
                    {industriesList.map((industry, index) => {
                        const IconComponent = industry.icon;
                        return (
                            <Link
                                href="/industries-served"
                                key={index}
                                className="group p-5 sm:p-6 bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-lg hover:border-(--primary-light) transition-all duration-300 flex items-start gap-4"
                            >
                                <div className="w-12 h-12 rounded-xl bg-(--bg-brand-soft) text-(--text-brand) flex items-center justify-center shrink-0 group-hover:bg-(--primary-background) group-hover:text-white transition-colors duration-300 mt-1">
                                    <IconComponent className="w-6 h-6" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-base sm:text-lg font-bold font-play text-gray-900 group-hover:text-(--text-brand) transition-colors flex items-center gap-1.5">
                                        <span>{industry.title}</span>
                                        <IoMdArrowForward className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                    </h3>
                                    <p className="text-gray-500 font-opensans text-xs sm:text-sm leading-relaxed">
                                        {industry.desc}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* CTA Button */}
                <div className="text-center">
                    <Link
                        href="/industries-served"
                        className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-(--primary-background) hover:bg-[#901f23] text-white font-play font-bold text-base uppercase tracking-wider rounded-lg shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 w-full sm:w-auto"
                    >
                        <span>Explore Industries We Serve</span>
                        <IoMdArrowForward className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

            </div>
        </section>
    );
}
