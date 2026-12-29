import React from "react";
import Badge from "../ui/Badge";
import { 
    HiOutlineClipboardCheck, 
    HiOutlinePencilAlt, 
    HiOutlineCubeTransparent, 
    HiOutlineCog, 
    HiOutlineTruck, 
    HiOutlineBadgeCheck 
} from "react-icons/hi";

const executionSteps = [
    {
        number: "01",
        title: "Project Requirement Review",
        icon: HiOutlineClipboardCheck,
        description: "We begin with the basic project parameters, including location, building use, approximate area, clear height, span, machinery requirements, crane loads, and expected timeline.",
    },
    {
        number: "02",
        title: "Engineering & Structural Planning",
        icon: HiOutlinePencilAlt,
        description: "The structural concept is developed around applicable design loads, operating requirements, and project constraints.",
    },
    {
        number: "03",
        title: "Civil & Foundation Coordination",
        icon: HiOutlineCubeTransparent,
        description: "Foundation requirements, column reactions, anchor bolts, pedestals and other civil interfaces are coordinated with the structural system.",
    },
    {
        number: "04",
        title: "Fabrication",
        icon: HiOutlineCog,
        description: "Approved structural components are fabricated according to the required drawings and project sequence.",
    },
    {
        number: "05",
        title: "Dispatch & Erection",
        icon: HiOutlineTruck,
        description: "Material dispatch and erection activities are coordinated according to site readiness and execution planning.",
    },
    {
        number: "06",
        title: "Project Completion",
        icon: HiOutlineBadgeCheck,
        description: "Final structural and project-stage checks are carried out before completion and handover of the executed scope.",
    },
];

export default function ExecutionProcessSection() {
    return (
        <section 
            aria-label="Execution & Process"
            className="relative w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-white border-t border-b border-gray-100 overflow-hidden"
        >
            {/* Background Accent Gradients */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-(--bg-brand-soft)/25 rounded-full blur-3xl pointer-events-none -ml-20 -mt-20" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-100/60 rounded-full blur-3xl pointer-events-none -mr-20 -mb-20" />

            <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10">
                
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 md:mb-16 animate-fadeInUp">
                    <Badge text="Execution Process" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold font-play text-gray-900 leading-tight">
                        From Project Requirement to <span className="text-(--text-brand)">Site Execution</span>
                    </h2>
                    <p className="font-opensans text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                        A structured, engineering-led workflow ensuring seamless coordination from initial planning to final handover.
                    </p>
                </div>

                {/* 6 Process Step Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {executionSteps.map((step, index) => {
                        const IconComponent = step.icon;
                        return (
                            <div
                                key={index}
                                className="group relative p-6 sm:p-8 bg-[#fafafa] rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-lg hover:border-(--primary-light) hover:bg-white transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    {/* Top Row: Number & Icon */}
                                    <div className="flex items-center justify-between mb-5">
                                        <span className="text-3xl sm:text-4xl font-extrabold font-play text-(--primary-background) opacity-80 group-hover:opacity-100 transition-opacity">
                                            {step.number}
                                        </span>
                                        <div className="w-11 h-11 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-700 group-hover:bg-(--primary-background) group-hover:text-white group-hover:border-(--primary-background) transition-colors duration-300">
                                            <IconComponent className="w-5 h-5" />
                                        </div>
                                    </div>

                                    {/* Step Title */}
                                    <h3 className="text-lg sm:text-xl font-bold font-play text-gray-900 mb-3 group-hover:text-(--text-brand) transition-colors">
                                        {step.title}
                                    </h3>

                                    {/* Step Description */}
                                    <p className="text-gray-600 font-opensans text-sm leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>

                                {/* Bottom Progress bar accent on card */}
                                <div className="mt-6 w-8 h-1 bg-gray-200 group-hover:w-full group-hover:bg-(--primary-background) transition-all duration-500 rounded-full" />
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
