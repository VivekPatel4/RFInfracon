import React from "react";
import Link from "next/link";
import { IoMdArrowForward } from "react-icons/io";
import { 
    HiOutlineLocationMarker, 
    HiOutlineCube, 
    HiOutlineOfficeBuilding, 
    HiOutlineArrowsExpand, 
    HiOutlineSupport, 
    HiOutlineCog, 
    HiOutlineDocumentText, 
    HiOutlineCalendar,
    HiCheckCircle 
} from "react-icons/hi";
import Badge from "../ui/Badge";

const usefulInputs = [
    { label: "Project location", icon: HiOutlineLocationMarker },
    { label: "Approximate built-up area", icon: HiOutlineCube },
    { label: "Building application", icon: HiOutlineOfficeBuilding },
    { label: "Required clear height", icon: HiOutlineArrowsExpand },
    { label: "Crane requirement, if any", icon: HiOutlineSupport },
    { label: "Machinery or process requirements", icon: HiOutlineCog },
    { label: "Available drawing or layout", icon: HiOutlineDocumentText },
    { label: "Expected project schedule", icon: HiOutlineCalendar },
];

export default function LeadGenerationSection() {
    return (
        <section 
            aria-label="Planning a PEB Factory or Warehouse in Gujarat"
            className="w-full py-8 sm:py-12 md:py-16 bg-white border-t border-gray-100 overflow-hidden"
        >
            <div className="container mx-auto px-4 sm:px-6 md:px-10">
                <div className="relative rounded-[2.5rem] bg-gradient-to-br from-gray-900 via-[#18181b] to-black text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl border border-gray-800">
                    
                    {/* Background Ambient Glow */}
                    <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-(--primary-background)/20 rounded-full blur-3xl pointer-events-none -mr-24 -mt-24" />
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-900/15 rounded-full blur-2xl pointer-events-none -ml-20 -mb-20" />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                        
                        {/* Left Column: Heading, Subtitle & CTA */}
                        <div className="lg:col-span-6 space-y-6">
                            <Badge text="Project Consultation & Estimation" />
                            
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold font-play leading-tight text-white">
                                Planning a PEB Factory or Warehouse in <span className="text-(--text-brand)">Gujarat?</span>
                            </h2>

                            <p className="font-opensans text-gray-300 text-base sm:text-lg leading-relaxed">
                                For an accurate preliminary discussion, share your basic project information with our engineering team.
                            </p>

                            <div className="pt-2">
                                <Link
                                    href="/contact-us"
                                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-(--primary-background) hover:bg-[#901f23] text-white font-play font-bold text-base uppercase tracking-wider rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 w-full sm:w-auto"
                                >
                                    <span>Get Free Project Review</span>
                                    <IoMdArrowForward className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>

                        {/* Right Column: Useful Inputs List */}
                        <div className="lg:col-span-6">
                            <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                                <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-white/10">
                                    <span className="w-2 h-5 bg-(--primary-background) rounded-full inline-block" />
                                    <h3 className="text-base sm:text-lg font-bold font-play text-white uppercase tracking-wider">
                                        Useful inputs include:
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {usefulInputs.map((item, idx) => {
                                        const IconComp = item.icon;
                                        return (
                                            <div 
                                                key={idx}
                                                className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-(--primary-light) hover:bg-white/10 transition-all duration-200"
                                            >
                                                <div className="w-7 h-7 rounded-lg bg-(--bg-brand-soft)/20 text-(--primary-light) flex items-center justify-center shrink-0">
                                                    <IconComp className="w-4 h-4" />
                                                </div>
                                                <span className="text-xs sm:text-sm font-medium text-gray-200 font-opensans">
                                                    {item.label}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
