import React from "react";
import Link from "next/link";
import { IoMdArrowForward } from "react-icons/io";
import { HiOutlineLocationMarker, HiCheckCircle } from "react-icons/hi";
import Badge from "../ui/Badge";

const ahmedabadBelt = [
    { name: "Ahmedabad", href: "/service-location/ahmedabad/peb-structure-manufacturer" },
    { name: "Changodar", href: "/service-location/ahmedabad/peb-buildings-in-changodar" },
    { name: "Sanand", href: "/service-location/ahmedabad/peb-structures-in-sanand" },
    { name: "Vatva GIDC", href: "/service-location/ahmedabad/peb-construction-in-vatva-gidc" },
    { name: "Naroda GIDC", href: "/service-location/ahmedabad/factory-shed-construction-in-naroda-gidc" },
    { name: "Odhav GIDC", href: "/service-location/ahmedabad/peb-structure-in-odhav-gidc" },
    { name: "Kathwada GIDC", href: "/service-location/ahmedabad/peb-construction-in-kathwada-gidc" },
    { name: "Aslali", href: "/service-location/ahmedabad/warehouse-construction-in-aslali" },
    { name: "Bavla", href: "/service-location/ahmedabad/warehouse-construction-in-bavla" },
];

const acrossGujarat = [
    { name: "Dahej", href: "/service-location/gujarat/peb-structure-services-in-dahej-sez" },
    { name: "Vapi", href: "/service-location/gujarat/industrial-shed-construction-in-vapi" },
    { name: "Rajkot & Shapar-Veraval", href: "/service-location/gujarat/peb-contractor-in-rajkot" },
    { name: "Vadodara, Makarpura & Savli", href: "/service-location/gujarat/industrial-shed-in-vadodara" },
    { name: "Mehsana", href: "/service-location/gujarat/industrial-shed-in-mehsana" },
    { name: "Gandhinagar", href: "/service-location" },
    { name: "Himmatnagar", href: "/service-location" },
    { name: "Other industrial locations across Gujarat", href: "/service-location" },
];

export default function HomeLocationSection() {
    return (
        <section 
            aria-label="PEB and Industrial Projects Across Gujarat"
            className="relative w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-white border-b border-gray-100 overflow-hidden"
        >
            {/* Background Map / Geometric Texture */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-(--bg-brand-soft)/20 rounded-full blur-3xl pointer-events-none -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gray-100/60 rounded-full blur-3xl pointer-events-none -ml-32 -mb-32" />

            <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10">
                
                {/* Section Header */}
                <div className="text-center max-w-4xl mx-auto space-y-4 mb-12 md:mb-16 animate-fadeInUp">
                    <Badge text="Service Locations" />
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold font-play text-gray-900 leading-tight">
                        PEB & Industrial Projects <span className="text-(--text-brand)">Across Gujarat</span>
                    </h2>
                    <p className="font-opensans text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
                        RF Infra serves industrial clients across Ahmedabad and key manufacturing regions of Gujarat.
                    </p>
                </div>

                {/* 2 Location Hub Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    
                    {/* Card 1: Ahmedabad Industrial Belt */}
                    <div className="p-6 sm:p-8 bg-[#fafafa] rounded-3xl border border-gray-200/90 shadow-sm flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                                <div className="w-10 h-10 rounded-xl bg-(--bg-brand-soft) text-(--text-brand) flex items-center justify-center">
                                    <HiOutlineLocationMarker className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-lg sm:text-xl font-bold font-play text-gray-900">
                                        Ahmedabad Industrial Belt
                                    </h3>
                                    <p className="text-xs text-gray-500 font-opensans">
                                        Core Manufacturing, Logistics & GIDC Clusters
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {ahmedabadBelt.map((loc, idx) => (
                                    <Link 
                                        key={idx}
                                        href={loc.href}
                                        className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/70 hover:border-(--primary-light) hover:text-(--text-brand) transition-all duration-200 group"
                                    >
                                        <HiCheckCircle className="w-4 h-4 text-(--primary-background) shrink-0 group-hover:scale-110 transition-transform" />
                                        <span className="text-sm font-semibold text-gray-800 group-hover:text-(--text-brand) font-opensans">
                                            {loc.name}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Across Gujarat */}
                    <div className="p-6 sm:p-8 bg-[#fafafa] rounded-3xl border border-gray-200/90 shadow-sm flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                                <div className="w-10 h-10 rounded-xl bg-gray-200 text-gray-800 flex items-center justify-center">
                                    <HiOutlineLocationMarker className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-lg sm:text-xl font-bold font-play text-gray-900">
                                        Across Gujarat
                                    </h3>
                                    <p className="text-xs text-gray-500 font-opensans">
                                        Major Special Economic Zones & Industrial Corridors
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {acrossGujarat.map((loc, idx) => (
                                    <Link 
                                        key={idx}
                                        href={loc.href}
                                        className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/70 hover:border-(--primary-light) hover:text-(--text-brand) transition-all duration-200 group"
                                    >
                                        <HiCheckCircle className="w-4 h-4 text-(--primary-background) shrink-0 group-hover:scale-110 transition-transform" />
                                        <span className="text-sm font-semibold text-gray-800 group-hover:text-(--text-brand) font-opensans">
                                            {loc.name}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>

                {/* Centered CTA Button */}
                <div className="flex justify-center mt-8 md:mt-10">
                    <Link
                        href="/service-location"
                        className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-(--primary-background) hover:bg-[#901f23] text-white font-play font-bold text-base uppercase tracking-wider rounded-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
                    >
                        <span>Explore Our Service Locations</span>
                        <IoMdArrowForward className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

            </div>
        </section>
    );
}
