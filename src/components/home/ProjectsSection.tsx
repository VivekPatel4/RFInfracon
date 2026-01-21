"use client";
import { useState } from "react";
import Image from "next/image";
import { IoIosArrowBack, IoIosArrowForward, IoMdArrowForward } from "react-icons/io";
import Button from '@/components/ui/Button';
import Link from "next/link";


interface ProjectImage {
    id: string;
    src: string;
    alt: string;
    title?: string;
    location?: string;
}

export default function ProjectsSection() {
    const [currentSlide, setCurrentSlide] = useState<number>(2);

    const projectImages: ProjectImage[] = [
        {
            id: "1",
            src: "/home/Featured-Projects.jpg",
            alt: "Industrial Project 1",
            title: "Industrial Project 1",
            location: "Ahmedabad, Gujarat",
        },
        {
            id: "2",
            src: "/home/Featured-Projects.jpg",
            alt: "Warehouse Project",
            title: "Warehouse Project",
            location: "Ahmedabad, Gujarat",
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
            title: "Industrial Shed",
            location: "Ahmedabad, Gujarat",
        },
        {
            id: "5",
            src: "/home/Featured-Projects.jpg",
            alt: "Factory Construction",
            title: "Factory Construction",
            location: "Ahmedabad, Gujarat",
        },
    ];

    const handlePrevious = (): void => {
        setCurrentSlide((prev) => (prev - 1 + projectImages.length) % projectImages.length);
    };

    const handleNext = (): void => {
        setCurrentSlide((prev) => (prev + 1) % projectImages.length);
    };

    const handleViewAllProjects = (): void => {
        console.log("View all projects");
    };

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
                            const len = projectImages.length;
                            let offset = (index - currentSlide + len) % len;
                            if (offset > len / 2) offset -= len;

                            // Determine styles based on offset
                            let zIndexClass = "z-0";
                            let sizeClasses = "w-28 h-28 lg:w-64 lg:h-64"; // Default fallback
                            let grayscale = "grayscale";
                            let positionClasses = "left-1/2 bottom-0";
                            let opacityClass = "opacity-100";
                            let transformScale = "scale-75";
                            let cursorClass = "cursor-pointer"; // Enable clicking

                            if (offset === 0) {
                                // Center
                                zIndexClass = "z-50";
                                grayscale = "grayscale-0";
                                sizeClasses = "w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96";
                                positionClasses = "left-1/2 bottom-[20px] md:bottom-[50px] lg:bottom-[80px]";
                                transformScale = "scale-100";
                                cursorClass = "cursor-default"; // Center image might not need pointer if clicking it does nothing, or keep it for consistency
                            } else if (Math.abs(offset) === 1) {
                                // Neighbors
                                zIndexClass = "z-40";
                                sizeClasses = "w-40 h-40 md:w-56 md:h-56 lg:w-64 lg:h-64";

                                transformScale = "scale-90";

                                positionClasses = offset === 1
                                    ? "left-[calc(50%+32%)] lg:left-[calc(50%+28%)] bottom-[40px] md:bottom-[80px] lg:bottom-[112px]"
                                    : "left-[calc(50%-32%)] lg:left-[calc(50%-28%)] bottom-[40px] md:bottom-[80px] lg:bottom-[112px]";
                            } else if (Math.abs(offset) === 2) {
                                zIndexClass = "z-30";
                                sizeClasses = "w-28 h-28 md:w-40 md:h-40 lg:w-64 lg:h-64";
                                transformScale = "scale-75";
                                opacityClass = "opacity-0 lg:opacity-100";

                                positionClasses = offset === 2
                                    ? "left-[calc(50%+50%)] bottom-[-15px]"
                                    : "left-[calc(50%-50%)] bottom-[-15px]";
                            } else {
                                opacityClass = "opacity-0";
                                positionClasses = "left-1/2 bottom-0";
                                transformScale = "scale-50";
                                cursorClass = "";
                            }

                            return (
                                <div
                                    key={project.id}
                                    onClick={() => setCurrentSlide(index)}
                                    className={`absolute transform -translate-x-1/2 transition-all duration-500 ease-out bg-gray-200 overflow-hidden border-[0.5px] border-(--border-primary) shadow-[0px_0px_4.8px_1px_#9D9D9D] rounded-full ${sizeClasses} ${grayscale} ${zIndexClass} ${positionClasses} ${opacityClass} ${cursorClass}`}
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
                                                <h3 className="text-(--text-white) font-play font-bold text-lg lg:text-2xl mb-1 drop-shadow-md">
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

                <div className="flex justify-center gap-12 mb-12 lg:mb-16">
                    <button
                        onClick={handlePrevious}
                        className="group w-14 h-14 rounded-full bg-black shadow-xl flex items-center justify-center hover:bg-(--primary-background) transition-all duration-300 active:scale-90"
                        aria-label="Previous project"
                    >
                        <IoIosArrowBack color="white" size={24} className="transition-transform duration-300 group-hover:-translate-x-1" />
                    </button>
                    <button
                        onClick={handleNext}
                        className="group w-14 h-14 rounded-full bg-black shadow-xl flex items-center justify-center hover:bg-(--primary-background) transition-all duration-300 active:scale-90"
                        aria-label="Next project"
                    >
                        <IoIosArrowForward color="white" size={24} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                </div>

                <div className="text-center animate-fadeInUp duration-300">
                    <Link suppressHydrationWarning href="/projects">
                        <Button
                            text_font_size="text-base lg:text-lg"
                            text_color="text-white"
                            fill_background_color="bg-black"
                            border_border_radius="rounded-lg"
                            className="group w-96 h-12 bg-black border border-(--border-primary) hover:bg-(--primary-background) hover:scale-105"
                            onClick={handleViewAllProjects}
                            endIcon={<IoMdArrowForward color="white" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />}
                        >
                            View All Projects
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
