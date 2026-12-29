'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IoPlaySharp, IoClose } from "react-icons/io5";
import { IoMdArrowForward } from "react-icons/io";
import Badge from '../ui/Badge';

interface Service {
    id: string;
    title: string;
    description: string;
    isActive?: boolean;
    icon: string;
    slug?: string;
}

interface ServicesSectionProps {
    title?: string;
    highlightTitle?: string;
    description?: string;
    services: Service[];
}

export default function ServicesSection({
    title,
    highlightTitle = "Services",
    description = "We provide comprehensive industrial infrastructure solutions, specializing in PEB steel buildings, smart warehousing, and heavy engineering fabrication with turnkey execution.",
    services
}: ServicesSectionProps) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleModal = () => setIsOpen(!isOpen);

    return (
        <section className="relative w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-[#F8F9FA] overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: "url('/home/Services-bg.svg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                }}
            ></div>

            <div className="container mx-auto px-4 md:px-10 relative z-10">

                {/* Header */}
                <div className="text-center mb-16 space-y-4 animate-fadeInUp">
                    <Badge text="Our Services" />
                    <h2 className="text-4xl md:text-5xl font-bold font-play text-(--text-secondary)">
                        {title} <span className="text-(--primary-background)">{highlightTitle}</span>
                    </h2>
                    <p className="max-w-5xl font-opensans mx-auto text-(--text-secondary) text-lg">
                        {description}
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Link
                            href={`/services/${service.slug}`}
                            key={service.id}
                            style={{ animationDelay: `${index * 100}ms` }}
                            className={`
                                relative p-8 
                                bg-(--primary-foreground) 
                                rounded-sm
                                border transition-all duration-300 group
                                overflow-hidden isolate
                                before:absolute before:inset-0 before:bg-[#ba2028] before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out before:z-[-1]
                                hover:before:scale-x-100
                                animate-fadeInUp
                                border-transparent shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0px_0px_5.9px_-1px_#B5272C] hover:backdrop-blur-[15px]
                            `}
                        >
                            {/* Icon Container */}
                            <div className={`
                                w-16 h-16 mb-6 flex items-center justify-center rounded-lg transition-colors relative border border-transparent
                                ${service.isActive
                                    ? 'bg-(--primary-background)'
                                    : 'bg-[#BA202826] group-hover:bg-(--primary-background) group-hover:border-white'}
                            `}>
                                <Image
                                    src={service.icon}
                                    alt={`${service.title} icon`}
                                    width={37}
                                    height={47}
                                    className="w-6 h-6 sm:w-8 sm:h-8 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                                />
                            </div>

                            <h3 className={`text-xl font-bold font-play mb-3 ${service.isActive ? 'text-(--text-white)' : 'text-(--text-secondary) group-hover:text-white'}`}>
                                {service.title}
                            </h3>

                            <p className={`line-clamp-4 font-opensans leading-relaxed text-sm ${service.isActive ? 'text-white' : 'text-(--text-muted) group-hover:text-white'}`}>
                                {service.description}
                            </p>

                            <div className={`mt-5 flex items-center gap-1.5 text-xs font-bold font-play uppercase tracking-wider ${service.isActive ? 'text-white' : 'text-(--primary-background) group-hover:text-white'} transition-colors`}>
                                <span>Explore {service.title}</span>
                                <IoMdArrowForward className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Watch Video Button (FIXED) */}
                <div className="
                    relative mt-12 flex justify-center
                    xl:absolute xl:bottom-4 xl:right-64
                ">
                    <div className="relative w-40 h-40 flex items-center justify-center">
                        {/* Rotating Text */}
                        <div className="absolute inset-0 animate-spin-slow">
                            <svg viewBox="0 0 100 100" width="100%" height="100%">
                                <defs>
                                    <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                                </defs>
                                <text fontSize="13.5" letterSpacing="3" fill="#333" className="font-mono font-medium">
                                    <textPath xlinkHref="#circle">
                                        watchvideo watchvideo
                                    </textPath>
                                </text>
                            </svg>
                        </div>

                        {/* Center Play Button */}
                        <div
                            className="relative z-10 flex items-center justify-center cursor-pointer group/play"
                            onClick={toggleModal}
                        >
                            <div className="absolute w-25 h-25 bg-(--primary-background) opacity-20 rounded-full group-hover/play:scale-110 transition-transform duration-300"></div>
                            <div className="w-20 h-20 bg-(--primary-background) rounded-full flex items-center justify-center text-(--text-white) shadow-lg relative z-20 group-hover/play:bg-[#9c1b22] transition-colors duration-300">
                                <IoPlaySharp size={30} fill="currentColor" className="ml-1" />
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Video Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
                    <div className="relative w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
                        <button
                            onClick={toggleModal}
                            className="absolute top-4 left-4 z-[10000] text-white hover:text-(--primary-background) transition-colors p-2 bg-black/40 hover:bg-black/60 rounded-full"
                        >
                            <IoClose size={32} />
                        </button>
                        <iframe
                            className="w-full h-full"
                            src="https://www.youtube.com/embed/g6SblLv3FA0?autoplay=1&mute=0"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}
        </section>
    );
}
