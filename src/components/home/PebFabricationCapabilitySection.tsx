import React from "react";
import Link from "next/link";
import { IoMdArrowForward } from "react-icons/io";
import {
    HiOutlineCog,
    HiOutlineCubeTransparent,
    HiOutlineClipboardCheck,
    HiOutlineShieldCheck,
    HiOutlineTruck,
    HiOutlineDocumentText,
} from "react-icons/hi";
import Badge from "../ui/Badge";

const capabilityPoints = [
    {
        title: "Structural steel fabrication",
        icon: HiOutlineCog,
    },
    {
        title: "Primary & secondary steel members",
        icon: HiOutlineCubeTransparent,
    },
    {
        title: "Project-specific steelwork",
        icon: HiOutlineDocumentText,
    },
    {
        title: "Fabrication according to approved drawings",
        icon: HiOutlineClipboardCheck,
    },
    {
        title: "Quality and dimensional checks",
        icon: HiOutlineShieldCheck,
    },
    {
        title: "Dispatch and erection coordination",
        icon: HiOutlineTruck,
    },
];

const PebFabricationCapabilitySection = () => {
    return (
        <section
            aria-label="PEB Manufacturing & Steel Fabrication Capability"
            className="relative w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-white border-t border-b border-gray-100 overflow-hidden"
        >
            {/* Background Decorative Gradients */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-(--bg-brand-soft)/30 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gray-50 rounded-full blur-2xl pointer-events-none -ml-20 -mb-20" />

            <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

                    {/* Left Column: Heading, Subheading & Narrative Paragraphs */}
                    <div className="lg:col-span-6 flex flex-col justify-start space-y-6">
                        <div>
                            {/* Eyebrow Badge */}
                            <div className="mb-4">
                                <Badge text="Manufacturing Capability" />
                            </div>

                            {/* Main Section Heading */}
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold font-play text-gray-900 leading-[1.2] tracking-tight mb-3">
                                PEB Manufacturing & Steel Fabrication <span className="text-(--text-brand)">Capability</span>
                            </h2>

                            {/* Subheading */}
                            <p className="text-base sm:text-lg font-bold font-play text-(--text-brand) tracking-wide">
                                From Structural Engineering to Fabricated Steel
                            </p>
                        </div>

                        {/* Description Paragraphs */}
                        <div className="space-y-4 text-gray-700 font-opensans text-base sm:text-lg leading-relaxed text-left md:text-justify">
                            <p>
                                RF Infra combines structural engineering and steel fabrication to support PEB projects through a coordinated project workflow. Our fabrication capability covers primary and secondary structural members and project-specific steelwork required for industrial buildings, warehouses and factory sheds.
                            </p>

                            <p className="text-gray-600">
                                The process connects engineering drawings, fabrication, quality checks, dispatch and site erection planning, helping reduce coordination gaps between design and execution.
                            </p>
                        </div>

                        {/* CTA Button */}
                        <div className="pt-2">
                            <Link
                                href="/services/structural-steel-fabrication"
                                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-(--primary-background) hover:bg-[#901f23] text-white font-play font-bold text-base uppercase tracking-wider rounded-lg shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 w-full sm:w-auto"
                            >
                                <span>Explore Structural Steel Fabrication</span>
                                <IoMdArrowForward className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: Capability Points Grid */}
                    <div className="lg:col-span-6">
                        <div className="p-6 sm:p-8 rounded-3xl bg-[#fbfbfb] border border-gray-200/90 shadow-sm">
                            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-200">
                                <span className="w-2 h-6 bg-(--primary-background) rounded-full inline-block" />
                                <h3 className="text-lg sm:text-xl font-bold font-play text-gray-900">
                                    Capability points:
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                                {capabilityPoints.map((item, index) => {
                                    const IconComp = item.icon;
                                    return (
                                        <div
                                            key={index}
                                            className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-gray-200/80 hover:border-(--primary-light) hover:shadow-md transition-all duration-300 group"
                                        >
                                            <div className="w-10 h-10 rounded-lg bg-(--bg-brand-soft) text-(--text-brand) flex items-center justify-center shrink-0 group-hover:bg-(--primary-background) group-hover:text-white transition-colors duration-300">
                                                <IconComp className="w-5 h-5" />
                                            </div>
                                            <span className="text-sm font-semibold text-gray-800 font-opensans group-hover:text-gray-900 leading-snug">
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

export default PebFabricationCapabilitySection;
