import React from "react";
import Link from "next/link";
import { IoMdArrowForward } from "react-icons/io";
import { 
    HiOutlineCog, 
    HiOutlineRefresh, 
    HiOutlineTruck, 
    HiOutlineCube, 
    HiOutlineArrowsExpand, 
    HiOutlineSun, 
    HiOutlineTrendingUp, 
    HiOutlineViewGrid,
    HiOutlineSupport,
    HiOutlineShieldCheck
} from "react-icons/hi";
import Badge from "../ui/Badge";

const operationalRequirements = [
    { title: "Machinery layout", icon: HiOutlineCog },
    { title: "Production workflow", icon: HiOutlineRefresh },
    { title: "Crane and equipment loads", icon: HiOutlineSupport },
    { title: "Raw-material movement", icon: HiOutlineCube },
    { title: "Finished-goods movement", icon: HiOutlineTruck },
    { title: "Loading and unloading access", icon: HiOutlineViewGrid },
    { title: "Required clear height", icon: HiOutlineArrowsExpand },
    { title: "Ventilation and daylight", icon: HiOutlineSun },
    { title: "Future expansion", icon: HiOutlineTrendingUp },
    { title: "Utility and service coordination", icon: HiOutlineShieldCheck },
];

const OperationsCentricSection = () => {
    return (
        <section 
            aria-label="Industrial Buildings Designed Around Your Operations"
            className="relative w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-white border-t border-b border-gray-100 overflow-hidden"
        >
            {/* Background Decorative Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
                <div className="absolute top-10 right-0 w-96 h-96 bg-(--bg-brand-soft)/30 rounded-full blur-3xl" />
                <div className="absolute bottom-10 left-0 w-80 h-80 bg-gray-100/60 rounded-full blur-2xl" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    
                    {/* Left Column: Heading, Core Narrative & CTA */}
                    <div className="lg:col-span-6 flex flex-col justify-start space-y-6">
                        <div>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold font-play text-gray-900 leading-[1.2] tracking-tight mb-5">
                                Industrial Buildings Designed Around Your <span className="text-(--text-brand)">Operations</span>
                            </h2>
                        </div>

                        <div className="space-y-4 text-gray-700 font-opensans text-base sm:text-lg leading-relaxed text-left md:text-justify">
                            <p>
                                An industrial building should not be designed only around its external dimensions.
                            </p>
                            
                            <p>
                                The structural system needs to support what happens inside the facility.
                            </p>

                            <p className="text-gray-600">
                                This engineering-led approach helps create PEB and industrial buildings that support the actual operating requirements of the business, rather than treating the building as a standard shed.
                            </p>
                        </div>

                        {/* CTA Button */}
                        <div className="pt-2">
                            <Link 
                                href="/contact-us"
                                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-(--primary-background) hover:bg-[#901f23] text-white font-play font-bold text-base uppercase tracking-wider rounded-lg shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 w-full sm:w-auto"
                            >
                                <span>Discuss Your Building Requirements</span>
                                <IoMdArrowForward className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: 10 Operational Parameters Grid */}
                    <div className="lg:col-span-6">
                        <div className="p-6 sm:p-8 rounded-3xl bg-[#fbfbfb] border border-gray-200/90 shadow-sm">
                            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-200">
                                <span className="w-2 h-6 bg-(--primary-background) rounded-full inline-block" />
                                <h3 className="text-lg sm:text-xl font-bold font-play text-gray-900">
                                    RF Infra plans industrial buildings by considering operational requirements such as:
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                                {operationalRequirements.map((item, index) => {
                                    const IconComp = item.icon;
                                    return (
                                        <div 
                                            key={index}
                                            className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-gray-200/70 hover:border-(--primary-light) hover:shadow-sm transition-all duration-200 group"
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-(--bg-brand-soft) text-(--text-brand) flex items-center justify-center shrink-0 group-hover:bg-(--primary-background) group-hover:text-white transition-colors">
                                                <IconComp className="w-4 h-4" />
                                            </div>
                                            <span className="text-sm font-semibold text-gray-800 font-opensans group-hover:text-gray-900">
                                                {item.title}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default OperationsCentricSection;
