"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

interface ProjectImage {
    id: string;
    src: string;
    alt: string;
    title?: string;
    location?: string;
}

const Button = ({
    text,
    onClick,
    className,
    text_font_size,
    text_color,
    fill_background_color,
    border_border_radius,
}: any) => {
    return (
        <button
            onClick={onClick}
            className={`font-play font-medium transition-all duration-300 ${text_font_size || "text-base"} ${text_color || "text-white"} ${fill_background_color || "bg-black"} ${border_border_radius || "rounded"} ${className} hover:opacity-90 active:scale-95`}
        >
            {text}
        </button>
    );
};

export default function ProjectsSection() {
    const [currentSlide, setCurrentSlide] = useState<number>(2); // Start with middle index as main if possible, or just 0 and logic handles it.
    // Let's use 2 so that '3' is center initially? No, logic depends on rotation.
    // Let's assume indices 0,1,2,3,4. 
    // If we simply rotate order, 2 is center.

    const projectImages: ProjectImage[] = [
        {
            id: "1",
            src: "/home/Featured-Projects.jpg",
            alt: "Industrial Project 1",
        },
        {
            id: "2",
            src: "/home/Featured-Projects.jpg",
            alt: "Warehouse Project",
        },
        {
            id: "3",
            src: "/home/Featured-Projects.jpg",
            alt: "Cold Storage Facility",
            title: "Cold Storage Facility",
            location: "Ahmedabad, Gujarat",
        },
        {
            id: "4",
            src: "/home/Featured-Projects.jpg",
            alt: "Industrial Shed",
        },
        {
            id: "5",
            src: "/home/Featured-Projects.jpg",
            alt: "Factory Construction",
        },
    ];

    const handlePrevious = (): void => {
        setCurrentSlide((prev) => (prev - 1 + projectImages.length) % projectImages.length);
    };

    const handleNext = (): void => {
        setCurrentSlide((prev) => (prev + 1) % projectImages.length);
    };

    const handleViewAllProjects = (): void => {
        // Handle view all projects navigation
        console.log("View all projects");
    };

    // Calculate rotation to put currentSlide in the visual center (index 2 of 5 visible items)
    // We want the array of 5 items to be: [current-2, current-1, current, current+1, current+2]




    return (
        <section
            className="w-full bg-cover bg-center bg-no-repeat bg-[#F5F5F5] relative overflow-hidden"
            style={{
                backgroundImage:
                    "url('/home/Featured-Projects-bg.png')",
            }}
        >
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-14 py-16 lg:py-20 relative z-10">
                {/* Section Header */}
                <div className="text-center space-y-4 lg:space-y-4">
                    <div className="inline-flex px-6 py-1 bg-[#3333334D] rounded-full">
                        <span className="text-sm text-(--text-secondary) font-play font-normal uppercase tracking-wider">
                            Projects
                        </span>
                    </div>

                    <h2 className="text-5xl font-bold font-play leading-tight">
                        <span className="text-(--text-secondary)">Featured </span>
                        <span className="text-(--primary-background)">Projects</span>
                    </h2>

                    <p className="text-sm sm:text-base lg:text-lg text-(--text-secondary) font-play font-normal max-w-3xl mx-auto">
                        We offer comprehensive pre-engineered building solutions tailored to
                        your specific needs.
                    </p>
                </div>

                {/* Projects Carousel */}
                <div className="relative mb-12 lg:mb-20">
                    <div className="relative h-[350px] sm:h-[450px] md:h-[500px] lg:h-[550px] w-full perspective-1000">
                        {projectImages.map((project, index) => {
                            // Calculate offset relative to currentSlide
                            const len = projectImages.length;
                            // standard circular distance
                            let offset = (index - currentSlide + len) % len;
                            // Convert to signed distance for easier positioning: -2, -1, 0, 1, 2
                            if (offset > len / 2) offset -= len;

                            // Determine styles based on offset
                            let zIndexClass = "z-0";
                            let sizeClasses = "w-28 h-28 lg:w-64 lg:h-64"; // Default fallback
                            let grayscale = "grayscale";
                            let positionClasses = "left-1/2 bottom-0";
                            let opacityClass = "opacity-100";
                            let transformScale = "scale-75";

                            if (offset === 0) {
                                // Center
                                zIndexClass = "z-50";
                                grayscale = "grayscale-0";
                                // Mobile: w-64 (256px), Tablet: w-80 (320px), Desktop: w-96 (384px) - Preserved
                                sizeClasses = "w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96";
                                positionClasses = "left-1/2 bottom-[20px] md:bottom-[50px] lg:bottom-[80px]";
                                transformScale = "scale-100";
                            } else if (Math.abs(offset) === 1) {
                                // Neighbors
                                zIndexClass = "z-40";
                                // Mobile: w-40 (160px), Tablet: w-56 (224px), Desktop: w-64 (256px) - Preserved
                                sizeClasses = "w-40 h-40 md:w-56 md:h-56 lg:w-64 lg:h-64";

                                transformScale = "scale-90";

                                const leftVal = offset === 1 ? "calc(50%+32%)" : "calc(50%-32%)";
                                const leftValLg = offset === 1 ? "calc(50%+28%)" : "calc(50%-28%)";
                                // Use style for complex calc in class or arbitrary if possible. Arbitrary valid classes:
                                positionClasses = offset === 1
                                    ? "left-[calc(50%+32%)] lg:left-[calc(50%+28%)] bottom-[40px] md:bottom-[80px] lg:bottom-[112px]"
                                    : "left-[calc(50%-32%)] lg:left-[calc(50%-28%)] bottom-[40px] md:bottom-[80px] lg:bottom-[112px]";
                            } else if (Math.abs(offset) === 2) {
                                // Far outer
                                zIndexClass = "z-30";
                                sizeClasses = "w-28 h-28 md:w-40 md:h-40 lg:w-64 lg:h-64";
                                transformScale = "scale-75";
                                // Hide on mobile/tablet to avoid clutter, show on desktop
                                opacityClass = "opacity-0 lg:opacity-100";

                                positionClasses = offset === 2
                                    ? "left-[calc(50%+50%)] bottom-[-15px]"
                                    : "left-[calc(50%-50%)] bottom-[-15px]";
                            } else {
                                opacityClass = "opacity-0";
                                positionClasses = "left-1/2 bottom-0"; // Prevent jumping
                                transformScale = "scale-50";
                            }

                            return (
                                <div
                                    key={project.id}
                                    className={`absolute transform -translate-x-1/2 transition-all duration-500 ease-out bg-gray-200 overflow-hidden border-[0.5px] border-(--border-primary) shadow-[0px_0px_4.8px_1px_#9D9D9D] rounded-full ${sizeClasses} ${grayscale} ${zIndexClass} ${positionClasses} ${opacityClass}`}
                                >
                                    <Image
                                        src={project.src}
                                        alt={project.alt}
                                        fill
                                        className="object-cover"
                                    />

                                    {/* Overlay for Center Slide */}
                                    {offset === 0 && (
                                        <div className="absolute inset-0 bg-black/20 flex flex-col justify-end items-center pb-8 p-4 text-center animate-fadeIn">
                                            {project.title && (
                                                <h3 className="text-white font-play font-bold text-lg lg:text-2xl mb-1 drop-shadow-md">
                                                    {project.title}
                                                </h3>
                                            )}
                                            {project.location && (
                                                <p className="text-white/90 font-play text-sm lg:text-base drop-shadow-md">
                                                    {project.location}
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Navigation Controls */}
                <div className="flex justify-center gap-12 mb-12 lg:mb-16">
                    <button
                        onClick={handlePrevious}
                        className="group w-14 h-14 rounded-full bg-black shadow-xl flex items-center justify-center hover:bg-[#BA2028] transition-all duration-300 active:scale-90"
                        aria-label="Previous project"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white transform group-hover:-translate-x-1 transition-transform duration-300">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button
                        onClick={handleNext}
                        className="group w-14 h-14 rounded-full bg-black shadow-xl flex items-center justify-center hover:bg-[#BA2028] transition-all duration-300 active:scale-90"
                        aria-label="Next project"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white transform group-hover:translate-x-1 transition-transform duration-300">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                {/* View All Projects Button */}
                <div className="text-center animate-fadeInUp delay-300">
                    <Button
                        text="View All Projects →"
                        text_font_size="text-base lg:text-lg"
                        text_color="text-white"
                        fill_background_color="bg-black"
                        border_border_radius="rounded-lg"
                        className="w-96 h-12 border border-(--border-primary) hover:bg-[#BA2028] transition-colors duration-300 hover:scale-105"
                        onClick={handleViewAllProjects}
                    />
                </div>
            </div>
        </section>
    );
}
