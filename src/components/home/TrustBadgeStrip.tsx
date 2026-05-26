"use client";

import React from "react";
import { ShieldCheck, Award, FileText } from "lucide-react";
import Link from "next/link";

export default function TrustBadgeStrip() {
    const badges = [
        {
            icon: <ShieldCheck className="w-8 h-8 text-(--text-brand) group-hover:scale-110 transition-transform duration-300" />,
            title: "ISO 9001:2015",
            subtitle: "QMS Certified",
            description: "Quality Management System",
            pdf: "/About/RIDHISH FACTORY INFRACON PRIVATE LIMITED QMS.pdf"
        },
        {
            icon: <Award className="w-8 h-8 text-(--text-brand) group-hover:scale-110 transition-transform duration-300" />,
            title: "ISO 14001:2015",
            subtitle: "EMS Certified",
            description: "Environmental Management",
            pdf: "/About/RIDHISH FACTORY INFRACON PRIVATE LIMITED EMS.pdf"
        },
        {
            icon: <FileText className="w-8 h-8 text-(--text-brand) group-hover:scale-110 transition-transform duration-300" />,
            title: "ISO 45001:2018",
            subtitle: "OHSAS Compliant",
            description: "Occupational Health & Safety",
            pdf: "/About/RIDHISH FACTORY INFRACON PRIVATE LIMITED QMS.pdf" // EMS/QMS documents cover core processes
        }
    ];

    return (
        <div className="w-full bg-(--bg-secondary) border-y border-(--border-gray) py-8 px-6 md:px-16 lg:px-20 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-20 bg-(--primary-background) opacity-5 blur-3xl rounded-full pointer-events-none"></div>
            
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
                {/* Brand / Headline block */}
                <div className="text-center lg:text-left space-y-1">
                    <div className="flex items-center justify-center lg:justify-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-(--text-brand) animate-ping"></span>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-(--text-brand) font-play">
                            Certified Infrastructure Partner
                        </h4>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white font-play leading-tight">
                        Quality-Assured & Compliant Standards
                    </h3>
                    <p className="text-sm text-(--text-light) font-opensans">
                        Adhering strictly to international manufacturing & industrial safety protocols.
                    </p>
                </div>

                {/* ISO Badges Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full lg:w-auto">
                    {badges.map((badge, i) => (
                        <Link
                            key={i}
                            href={badge.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-4 bg-(--primary-foreground) hover:bg-black/30 border border-(--bg-brand-soft) hover:border-(--text-brand) p-4 rounded-xl transition-all duration-300 cursor-pointer hover:shadow-[0px_0px_10px_-2px_#B5272C] hover:-translate-y-0.5"
                        >
                            <div className="p-2 rounded-lg bg-(--bg-secondary) border border-white/5 group-hover:bg-(--primary-background)/10 transition-colors duration-300 shrink-0">
                                {badge.icon}
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="font-bold text-white text-md font-play group-hover:text-(--text-brand) transition-colors">
                                    {badge.title}
                                </span>
                                <span className="text-xs font-semibold text-(--text-brand) uppercase tracking-wide">
                                    {badge.subtitle}
                                </span>
                                <span className="text-[11px] text-(--text-light) font-opensans leading-tight">
                                    {badge.description}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
