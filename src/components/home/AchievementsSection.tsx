'use client';
import React from 'react';
import CountUp from 'react-countup';

const achievements = [
    {
        value: 30,
        suffix: '+',
        label: 'Industrial Construction Experience',
    },
    {
        value: 105,
        suffix: '+',
        label: 'Projects Executed',
    },
    {
        value: 35,
        suffix: '+',
        label: 'Industrial Facilities Supported',
    },
    {
        value: 85,
        suffix: '+',
        label: 'Satisfied Clients',
    },
];

export default function AchievementsSection() {
    return (
        <section 
            aria-label="Our Achievements & Industrial Experience"
            className="relative w-full py-16 md:py-24 bg-gradient-to-r from-[#94171d] via-[#ba2028] to-[#80141a] text-white overflow-hidden"
        >
            {/* Subtle Texture & Blur Accents */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-black/20 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 md:px-10 relative z-10">
                
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-3">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold font-play text-white tracking-tight leading-tight">
                        Our Achievements & Industrial Experience
                    </h2>
                    <p className="font-opensans text-white/90 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                        Over the years, Ridhish Factory Infracon has supported businesses with reliable industrial infrastructure solutions.
                    </p>
                </div>

                {/* 4 Horizontal Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                    {achievements.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 border border-white/20 group"
                        >
                            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold font-play text-(--primary-background) mb-2.5 group-hover:scale-105 transition-transform duration-300">
                                <CountUp end={item.value} duration={2.5} enableScrollSpy scrollSpyOnce />
                                {item.suffix}
                            </div>
                            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-700 font-play leading-snug">
                                {item.label}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
