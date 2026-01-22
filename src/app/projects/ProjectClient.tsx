"use client";
import ImageBanner from '@/components/ui/ImageBanner'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import React, { useState, useEffect } from 'react'

// Mock Data
const projectsData = [
    {
        id: 1,
        title: "Large Scale Warehouse",
        category: "WAREHOUSE",
        location: "Surat, Gujarat",
        image: "/Projects/banner.png",
        images: ["/Projects/banner.png", "/ContactUs/banner.png", "/Projects/banner.png"],
        description: "A state-of-the-art logistics facility covering 50,000 sq. ft., designed for high-efficiency storage and distribution."
    },
    {
        id: 2,
        title: "Steel Manufacturing Unit",
        category: "PEB BUILDING",
        location: "Vadodara, Gujarat",
        image: "/Projects/banner.png",
        images: ["/Projects/banner.png", "/Projects/banner.png"],
        description: "Custom pre-engineered building for heavy steel manufacturing, featuring reinforced crane beams and high-bay lighting."
    },
    {
        id: 3,
        title: "Industrial Shed Complex",
        category: "INDUSTRIAL SHAD",
        location: "Rajkot, Gujarat",
        image: "/Projects/banner.png",
        images: ["/Projects/banner.png", "/Projects/banner.png", "/Projects/banner.png", "/Projects/banner.png"],
        description: "Multiple industrial sheds designed for small to medium scale industries, optimizing space and ventilation."
    },
    {
        id: 4,
        title: "Turnkey Power Plant Infra",
        category: "Turnkey EPC",
        location: "Gandhinagar, Gujarat",
        image: "/Projects/banner.png",
        images: ["/Projects/banner.png", "/Projects/banner.png"],
        description: "End-to-end EPC solution for a thermal power plant ancillary unit, delivered within a tight 8-month timeline."
    },
    {
        id: 5,
        title: "Cold Storage Facility",
        category: "WAREHOUSE",
        location: "Ahmedabad, Gujarat",
        image: "/Projects/banner.png",
        images: ["/Projects/banner.png", "/Projects/banner.png", "/Projects/banner.png"],
        description: "Temperature-controlled warehouse facility ensuring freshness for agricultural produce export."
    },
    {
        id: 6,
        title: "Automobile Assembly Hall",
        category: "PEB BUILDING",
        location: "Sanand, Gujarat",
        image: "/Projects/banner.png",
        images: ["/Projects/banner.png", "/Projects/banner.png"],
        description: "Wide-span PEB structure designed for an automobile assembly line with minimal column obstruction."
    }
];

const page = () => {
    const [activeCategory, setActiveCategory] = useState("ALL");
    const [selectedProject, setSelectedProject] = useState<number | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const categories = ["ALL", "PEB BUILDING", "INDUSTRIAL SHAD", "WAREHOUSE", "Turnkey EPC"];

    // Reset carousel when modal opens
    useEffect(() => {
        if (selectedProject !== null) {
            setCurrentImageIndex(0);
        }
    }, [selectedProject]);

    // Filter projects logic
    const filteredProjects = activeCategory === "ALL"
        ? projectsData
        : projectsData.filter(project => project.category === activeCategory);

    // Get current project details
    const currentProject = projectsData.find(p => p.id === selectedProject);

    return (
        <>
            <ImageBanner
                backgroundImage="/Projects/banner.png"
                breadcrumbText='OUR PORTFOLIO'
                children={<h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
                    <span className="text-(--text-white)">Featured </span><br /><span className="text-(--text-brand)">Projects</span>
                </h1>}
                description='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.'
            />
            {/* Category Filter */}
            <div className="w-full mx-auto px-4 sm:px-6 lg:px-14 py-8 border-b">
                <div className="flex flex-wrap justify-start items-center gap-3 md:gap-4 lg:gap-5 w-full">
                    {categories.map((category) => (
                        <div key={category} onClick={() => setActiveCategory(category)}>
                            <Button
                                text={category}
                                text_font_size="text-sm md:text-base font-bold"
                                border_border_radius="rounded"
                                border_border="none"
                                text_font_family='font-opensans'
                                className={`transition-all duration-300 py-2 px-6 md:px-7 uppercase tracking-wide shadow-sm ${activeCategory === category
                                    ? "bg-(--primary-background) text-(--text-white) hover:bg-(--primary-background) hover:text-(--text-white)"
                                    : "bg-[#F4F4F4] text-(--text-secondary) hover:bg-(--primary-background) hover:text-(--text-white)"
                                    }`}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Projects Grid */}
            <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-14 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            onClick={() => setSelectedProject(project.id)}
                            className="group relative bg-(--primary-foreground) rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] transition-all duration-300 overflow-hidden cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="relative h-64 md:h-72 w-full overflow-hidden">
                                <div className="absolute inset-0" />
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Tag */}
                                <span className="absolute top-6 left-6 bg-(--primary-foreground)/50 group-hover:bg-(--primary-background) group-hover:text-(--text-white) duration-300 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-gray-700 rounded-full uppercase tracking-wider z-10 shadow-sm">
                                    {project.category}
                                </span>

                                {/* Hover Overlay & Button */}
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedProject(project.id);
                                        }}
                                        style={{ background: "linear-gradient(89.51deg, #BA2028 -1.91%, rgba(186, 32, 40, 0.36) 99.13%)" }}
                                        className="cursor-pointer text-(--text-white) px-8 py-3 rounded-lg text-sm transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
                                    >
                                        View Project
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 bg-(--primary-foreground) relative z-10">
                                <h3 className="text-xl md:text-2xl font-bold text-(--primary-background) mb-2">
                                    {project.title}
                                </h3>
                                <p className="text-gray-500 font-medium font-opensans text-sm md:text-base">
                                    {project.location}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Project Details Modal */}
            <Modal
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                className="bg-(--primary-foreground) [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
                {currentProject && (
                    <div className="w-full h-full flex flex-col">
                        {/* Hero Image Section */}
                        <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-112 shrink-0 bg-gray-100">
                            {currentProject.images.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    alt={`${currentProject.title} ${index + 1}`}
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${currentImageIndex === index ? "opacity-100" : "opacity-0"
                                        }`}
                                />
                            ))}

                            {/* Carousel Arrows */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setCurrentImageIndex((prev) => (prev === 0 ? currentProject.images.length - 1 : prev - 1));
                                }}
                                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 text-(--text-white) backdrop-blur-sm hover:bg-black/50 transition-all z-20"
                                aria-label="Previous image"
                            >
                                <ChevronLeft size={24} />
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setCurrentImageIndex((prev) => (prev + 1) % currentProject.images.length);
                                }}
                                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 text-(--text-white) backdrop-blur-sm hover:bg-black/50 transition-all z-20"
                                aria-label="Next image"
                            >
                                <ChevronRight size={24} />
                            </button>

                            {/* Carousel Dots */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                                {currentProject.images.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setCurrentImageIndex(index);
                                        }}
                                        className={`w-2.5 h-2.5 rounded-full shadow-sm transition-all duration-300 ${currentImageIndex === index
                                            ? "bg-(--primary-foreground) scale-125"
                                            : "bg-white/50 hover:bg-white/80"
                                            }`}
                                        aria-label={`Go to slide ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Modal Content */}
                        <div className="p-6 sm:p-8 md:p-10 flex flex-col gap-4">
                            <div className="space-y-1">
                                <h2 className="text-2xl md:text-4xl font-bold text-(--text-brand)">
                                    {currentProject.title}
                                </h2>
                                <p className="text-gray-500 font-opensans font-medium text-base md:text-lg">
                                    {currentProject.location}
                                </p>
                            </div>

                            <div className="w-full h-px bg-gray-200 my-2" />

                            <p className="text-gray-600 font-opensans leading-relaxed text-sm md:text-base text-justify">
                                {currentProject.description}
                            </p>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    )
}

export default page