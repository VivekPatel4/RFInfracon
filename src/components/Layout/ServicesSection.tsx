'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IoPlaySharp } from "react-icons/io5";
import Badge from '../ui/Badge';

interface Service {
    id: string;
    title: string;
    description: string;
    isActive?: boolean;
    icon: string;
    slug?: string;
}

export default function ServicesSection({ title, services }: { title?: string, services: Service[] }) {
    return (
        <section className="relative w-full py-20 bg-[#F8F9FA] overflow-hidden">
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
                        {title} <span className="text-(--primary-background)">Services</span>
                    </h2>
                    <p className="max-w-5xl font-opensans mx-auto text-(--text-secondary) text-lg">
                        We provide comprehensive industrial infrastructure solutions, specializing in PEB steel buildings, smart warehousing, and heavy engineering fabrication with turnkey execution.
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

                            <p className={`text-justify line-clamp-2 font-opensans leading-relaxed text-sm ${service.isActive ? 'text-white' : 'text-(--text-muted) group-hover:text-white'}`}>
                                {service.description}
                            </p>
                        </Link>
                    ))}
                </div>

                {/* Watch Video Button (FIXED) */}
                <div className="
                    relative mt-12 flex justify-center
                    xl:absolute xl:bottom-4 xl:right-64
                    pointer-events-none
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
                        <div className="relative z-10 flex items-center justify-center">
                            <div className="absolute w-25 h-25 bg-(--primary-background) opacity-20 rounded-full"></div>
                            <div className="w-20 h-20 bg-(--primary-background) rounded-full flex items-center justify-center text-(--text-white) shadow-lg relative z-20">
                                <IoPlaySharp size={30} fill="currentColor" className="ml-1" />
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
