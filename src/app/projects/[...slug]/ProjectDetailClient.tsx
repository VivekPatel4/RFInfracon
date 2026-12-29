"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
    HiOutlineLocationMarker, 
    HiOutlineClock, 
    HiOutlineCube, 
    HiOutlineOfficeBuilding, 
    HiOutlineCheckCircle, 
    HiOutlinePhone, 
    HiOutlineArrowRight,
    HiChevronLeft,
    HiChevronRight,
    HiOutlineSparkles,
    HiOutlineViewGrid,
    HiOutlineShieldCheck
} from "react-icons/hi";
import { Project, getProjectSlug } from "@/utils/projectUtils";
import { getImages } from "@/utils/utils";

interface ProjectDetailClientProps {
    project: Project;
    relatedProjects: Project[];
}

const isVideoUrl = (url: string) => {
    if (!url) return false;
    const cleanUrl = url.split("?")[0].toLowerCase();
    return /\.(mp4|webm|ogg|mov|m4v)$/i.test(cleanUrl);
};

export default function ProjectDetailClient({ project, relatedProjects }: ProjectDetailClientProps) {
    const images = project.projectImages || [];
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    const activeMedia = images[selectedImageIndex] || "/Projects/banner.png";
    const isCurrentVideo = isVideoUrl(activeMedia);

    const handleNextImage = () => {
        if (images.length > 0) {
            setSelectedImageIndex((prev) => (prev + 1) % images.length);
        }
    };

    const handlePrevImage = () => {
        if (images.length > 0) {
            setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
        }
    };

    const relatedServices = [
        {
            title: "PEB Steel Buildings",
            desc: "Custom engineered pre-engineered steel buildings with fast turnkey erection.",
            href: "/services/pre-engineered-buildings",
        },
        {
            title: "Industrial Shed Construction",
            desc: "Heavy-duty factory sheds and manufacturing workshops built for high loads.",
            href: "/services/industrial-shed-construction",
        },
        {
            title: "Structural Steel Fabrication",
            desc: "Precision in-house fabrication of primary frames, columns, rafters, and crane beams.",
            href: "/services/structural-steel-fabrication",
        },
        {
            title: "Turnkey Industrial EPC Projects",
            desc: "Comprehensive civil, structural, roofing, and flooring execution under one roof.",
            href: "/services/turnkey-industrial-epc-projects",
        },
    ];

    return (
        <main className="w-full bg-[#fcfcfc] text-gray-900 min-h-screen">
            
            {/* Top Breadcrumbs & Hero Header */}
            <div className="relative w-full bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white pt-36 sm:pt-44 md:pt-48 pb-14 md:pb-20 overflow-hidden">
                <div className="absolute inset-0 opacity-15 pointer-events-none">
                    <Image
                        src="/home/Featured-Projects-bg.png"
                        alt="Project Background"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                
                <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10">
                    {/* Breadcrumbs */}
                    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 font-opensans mb-6">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <Link href="/projects" className="hover:text-white transition-colors">Projects</Link>
                        <span>/</span>
                        <span className="text-(--text-brand) truncate max-w-[200px] sm:max-w-md font-semibold">{project.title}</span>
                    </nav>

                    {/* Title & Badges */}
                    <div className="max-w-4xl space-y-4 animate-fadeInUp">
                        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                            <span className="px-3.5 py-1 rounded-full text-xs font-bold font-play uppercase tracking-wider bg-(--primary-background) text-white shadow-sm">
                                {project.category || "PEB Project"}
                            </span>
                            {project.location && (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium font-opensans bg-white/10 text-gray-200 backdrop-blur-xs">
                                    <HiOutlineLocationMarker className="w-4 h-4 text-(--primary-light)" />
                                    {project.location}, Gujarat
                                </span>
                            )}
                            {project.duration && (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium font-opensans bg-white/10 text-gray-200 backdrop-blur-xs">
                                    <HiOutlineClock className="w-4 h-4 text-(--primary-light)" />
                                    {project.duration}
                                </span>
                            )}
                        </div>

                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bold font-play leading-tight text-white tracking-tight">
                            {project.title}
                        </h1>

                        <p className="text-gray-300 font-opensans text-base sm:text-lg leading-relaxed max-w-3xl">
                            Industrial facility engineered and executed with precision structural steel fabrication and site execution by RF Infracon.
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Content Layout */}
            <div className="container mx-auto px-4 sm:px-6 md:px-10 py-10 md:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    
                    {/* Left Column (8 cols): Media Gallery + Narrative + Scope */}
                    <div className="lg:col-span-8 space-y-10">
                        
                        {/* Interactive Project Media Gallery */}
                        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-gray-200/90 shadow-sm space-y-4">
                            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                                <h2 className="text-lg sm:text-xl font-bold font-play text-gray-900 flex items-center gap-2">
                                    <HiOutlineViewGrid className="w-5 h-5 text-(--text-brand)" />
                                    Project Gallery
                                </h2>
                                <span className="text-xs font-semibold text-gray-500 font-opensans">
                                    {images.length > 0 ? `${selectedImageIndex + 1} of ${images.length} Media` : "Featured"}
                                </span>
                            </div>

                            {/* Main Active Media Frame */}
                            <div className="relative w-full h-72 sm:h-96 md:h-[460px] rounded-2xl overflow-hidden bg-gray-900 group">
                                {isCurrentVideo ? (
                                    <video
                                        src={getImages(activeMedia)}
                                        controls
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <Image
                                        src={getImages(activeMedia)}
                                        alt={`${project.title} - View ${selectedImageIndex + 1}`}
                                        fill
                                        unoptimized
                                        className="object-cover cursor-pointer group-hover:scale-102 transition-transform duration-500"
                                        onClick={() => setIsLightboxOpen(true)}
                                    />
                                )}

                                {/* Navigation Arrows */}
                                {images.length > 1 && (
                                    <>
                                        <button
                                            onClick={handlePrevImage}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-(--primary-background) text-white flex items-center justify-center transition-all duration-200 backdrop-blur-xs cursor-pointer shadow-md"
                                            aria-label="Previous image"
                                        >
                                            <HiChevronLeft className="w-6 h-6" />
                                        </button>
                                        <button
                                            onClick={handleNextImage}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-(--primary-background) text-white flex items-center justify-center transition-all duration-200 backdrop-blur-xs cursor-pointer shadow-md"
                                            aria-label="Next image"
                                        >
                                            <HiChevronRight className="w-6 h-6" />
                                        </button>
                                    </>
                                )}
                            </div>

                            {/* Thumbnails Row */}
                            {images.length > 1 && (
                                <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 no-scrollbar">
                                    {images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedImageIndex(idx)}
                                            className={`relative w-20 h-16 sm:w-24 sm:h-20 shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                                                selectedImageIndex === idx
                                                    ? "border-(--primary-background) ring-2 ring-(--primary-background)/30 scale-102"
                                                    : "border-transparent opacity-70 hover:opacity-100"
                                            }`}
                                        >
                                            {isVideoUrl(img) ? (
                                                <div className="w-full h-full bg-gray-800 flex items-center justify-center text-white text-[10px] font-bold">
                                                    VIDEO
                                                </div>
                                            ) : (
                                                <Image
                                                    src={getImages(img)}
                                                    alt={`Thumbnail ${idx + 1}`}
                                                    fill
                                                    unoptimized
                                                    className="object-cover"
                                                />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Key Project Details Specs Bar */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-gray-200/90 shadow-xs">
                                <span className="text-xs font-semibold text-gray-500 font-opensans uppercase tracking-wider block mb-1">
                                    Location
                                </span>
                                <p className="text-base sm:text-lg font-bold font-play text-gray-900 flex items-center gap-1.5">
                                    <HiOutlineLocationMarker className="w-5 h-5 text-(--text-brand) shrink-0" />
                                    <span>{project.location || "Gujarat"}</span>
                                </p>
                            </div>

                            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-gray-200/90 shadow-xs">
                                <span className="text-xs font-semibold text-gray-500 font-opensans uppercase tracking-wider block mb-1">
                                    Structure Type
                                </span>
                                <p className="text-base sm:text-lg font-bold font-play text-gray-900 flex items-center gap-1.5">
                                    <HiOutlineCube className="w-5 h-5 text-(--text-brand) shrink-0" />
                                    <span className="capitalize">{project.category?.replace(/-/g, ' ') || "PEB Structure"}</span>
                                </p>
                            </div>

                            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-gray-200/90 shadow-xs col-span-2 sm:col-span-1">
                                <span className="text-xs font-semibold text-gray-500 font-opensans uppercase tracking-wider block mb-1">
                                    Project Duration
                                </span>
                                <p className="text-base sm:text-lg font-bold font-play text-gray-900 flex items-center gap-1.5">
                                    <HiOutlineClock className="w-5 h-5 text-(--text-brand) shrink-0" />
                                    <span>{project.duration || "On Schedule"}</span>
                                </p>
                            </div>
                        </div>

                        {/* Project Scope Section */}
                        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-200/90 shadow-sm space-y-5">
                            <h3 className="text-xl sm:text-2xl font-bold font-play text-gray-900 flex items-center gap-2.5">
                                <HiOutlineShieldCheck className="w-6 h-6 text-(--text-brand)" />
                                Project Scope & Execution Highlights
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                                {[
                                    "Structural Concept & Engineering Planning",
                                    "Primary & Secondary PEB Steel Structure",
                                    "Precision In-House Steel Fabrication",
                                    "Industrial Roofing & Cladding Systems",
                                    "Civil & Foundation Interface Coordination",
                                    "Safe On-Site Erection & Turnkey Handover"
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#fafafa] border border-gray-100">
                                        <HiOutlineCheckCircle className="w-5 h-5 text-(--primary-background) shrink-0 mt-0.5" />
                                        <span className="text-sm font-semibold text-gray-800 font-opensans">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Detailed Description & Narrative */}
                        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm space-y-6">
                            <h3 className="text-xl sm:text-2xl font-bold font-play text-gray-900">
                                Project Overview & Details
                            </h3>

                            {project.description ? (
                                <div 
                                    className="prose prose-gray max-w-none font-opensans text-gray-700 leading-relaxed text-left md:text-justify space-y-4 [&>h3]:text-xl [&>h3]:font-bold [&>h3]:font-play [&>h3]:text-gray-900 [&>h3]:mt-6 [&>h3]:mb-3 [&>p]:leading-relaxed [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-2 [&>a]:text-(--text-brand) [&>a]:font-semibold"
                                    dangerouslySetInnerHTML={{ __html: project.description }}
                                />
                            ) : (
                                <p className="font-opensans text-gray-700 text-base leading-relaxed">
                                    RF Infra delivered this industrial pre-engineered facility with complete engineering, fabrication, and erection coordination, meeting all structural standards and client operational timelines.
                                </p>
                            )}
                        </div>

                        {/* Built for Industrial Operations Callout */}
                        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white shadow-xl space-y-4 border border-gray-800">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-(--bg-brand-soft)/20 text-(--primary-light) text-xs font-bold font-play uppercase tracking-wider">
                                <HiOutlineSparkles className="w-4 h-4" />
                                Operational Excellence
                            </div>

                            <h3 className="text-xl sm:text-2xl font-bold font-play text-white">
                                Built for High-Performance Industrial Operations
                            </h3>

                            <p className="text-gray-300 font-opensans text-sm sm:text-base leading-relaxed">
                                Industrial and manufacturing buildings require clear spans, robust machinery foundation load capabilities, efficient crane movement, and flexible internal space. This project was planned to ensure seamless day-to-day operations and future scalability for the client.
                            </p>
                        </div>

                    </div>

                    {/* Right Column (4 cols): Sticky Lead Consultation Box & Related Services */}
                    <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-28">
                        
                        {/* Lead Consultation CTA Card */}
                        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-200/90 shadow-lg space-y-6">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-wider text-(--text-brand) font-play block mb-1">
                                    Direct Engineering Consultation
                                </span>
                                <h3 className="text-xl font-bold font-play text-gray-900 leading-snug">
                                    Planning a Similar Industrial Facility?
                                </h3>
                                <p className="text-xs text-gray-600 font-opensans mt-2">
                                    Share your project details with our structural engineering team for an accurate preliminary discussion and technical assessment.
                                </p>
                            </div>

                            {/* Checklist */}
                            <div className="space-y-2.5 pt-1 text-xs text-gray-700 font-opensans">
                                {[
                                    "Project location & land coordinates",
                                    "Approximate built-up area (Sq. Ft.)",
                                    "Required clear height & crane loads",
                                    "Target completion timeline"
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-2">
                                        <HiOutlineCheckCircle className="w-4 h-4 text-(--primary-background) shrink-0" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="space-y-3 pt-2">
                                <Link
                                    href="/contact-us"
                                    className="group flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-xl bg-(--primary-background) hover:bg-[#901f23] text-white font-play font-bold text-sm uppercase tracking-wider shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    <span>Discuss Your Project</span>
                                    <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>

                                <a
                                    href="tel:+918866201010"
                                    className="flex items-center justify-center gap-2.5 w-full py-3 px-6 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 font-play font-bold text-sm transition-all duration-200"
                                >
                                    <HiOutlinePhone className="w-4 h-4 text-(--primary-background)" />
                                    <span>+91 88662 01010</span>
                                </a>
                            </div>
                        </div>

                        {/* Related Services Links */}
                        <div className="p-6 rounded-3xl bg-white border border-gray-200/90 shadow-sm space-y-4">
                            <h4 className="text-base font-bold font-play text-gray-900 border-b border-gray-100 pb-3">
                                Related Industrial Services
                            </h4>

                            <div className="space-y-3">
                                {relatedServices.map((service, idx) => (
                                    <Link
                                        key={idx}
                                        href={service.href}
                                        className="group block p-3 rounded-xl bg-[#fafafa] hover:bg-(--bg-brand-soft)/30 border border-transparent hover:border-(--primary-light) transition-all duration-200"
                                    >
                                        <p className="text-sm font-bold font-play text-gray-900 group-hover:text-(--text-brand) transition-colors flex items-center justify-between">
                                            <span>{service.title}</span>
                                            <HiOutlineArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-(--text-brand) group-hover:translate-x-1 transition-transform" />
                                        </p>
                                        <p className="text-xs text-gray-500 font-opensans mt-1 line-clamp-1">
                                            {service.desc}
                                        </p>
                                    </Link>
                                ))}
                            </div>
                        </div>

                    </div>

                </div>

                {/* Related Projects Section */}
                {relatedProjects.length > 0 && (
                    <div className="mt-16 md:mt-24 border-t border-gray-200 pt-12 md:pt-16">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-wider text-(--text-brand) font-play">
                                    More Projects
                                </span>
                                <h3 className="text-2xl sm:text-3xl font-bold font-play text-gray-900 mt-1">
                                    Explore Other Industrial Developments
                                </h3>
                            </div>
                            <Link
                                href="/projects"
                                className="group inline-flex items-center gap-2 text-sm font-bold font-play text-(--text-brand) hover:underline"
                            >
                                <span>View All Projects</span>
                                <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                            {relatedProjects.map((rel) => (
                                <Link
                                    key={rel._id}
                                    href={`/projects/${getProjectSlug(rel)}`}
                                    className="group bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-(--primary-light) transition-all duration-300 flex flex-col"
                                >
                                    <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                                        <Image
                                            src={getImages(rel.projectImages?.[0] || "/Projects/banner.png")}
                                            alt={rel.title}
                                            fill
                                            unoptimized
                                            className="object-cover group-hover:scale-108 transition-transform duration-500"
                                        />
                                        <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-xs text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider font-play">
                                            {rel.category}
                                        </span>
                                    </div>

                                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h4 className="text-base sm:text-lg font-bold font-play text-gray-900 group-hover:text-(--text-brand) transition-colors line-clamp-2 mb-2">
                                                {rel.title}
                                            </h4>
                                            <p className="text-xs text-gray-500 font-opensans flex items-center gap-1">
                                                <HiOutlineLocationMarker className="w-3.5 h-3.5 text-(--text-brand)" />
                                                <span>{rel.location || "Gujarat"}</span>
                                            </p>
                                        </div>

                                        <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold font-play text-(--text-brand)">
                                            <span>View Full Details</span>
                                            <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

            </div>

            {/* Fullscreen Lightbox Modal */}
            {isLightboxOpen && (
                <div 
                    className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
                    onClick={() => setIsLightboxOpen(false)}
                >
                    <button
                        onClick={() => setIsLightboxOpen(false)}
                        className="absolute top-6 right-6 text-white text-3xl font-bold cursor-pointer hover:text-(--primary-light) transition-colors"
                        aria-label="Close lightbox"
                    >
                        &times;
                    </button>

                    <div 
                        className="relative max-w-5xl max-h-[85vh] w-full h-full flex items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {isCurrentVideo ? (
                            <video
                                src={getImages(activeMedia)}
                                controls
                                autoPlay
                                className="max-w-full max-h-full rounded-xl"
                            />
                        ) : (
                            <Image
                                src={getImages(activeMedia)}
                                alt={project.title}
                                fill
                                unoptimized
                                className="object-contain"
                            />
                        )}
                    </div>
                </div>
            )}

        </main>
    );
}
