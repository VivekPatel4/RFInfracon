"use client"
import React from 'react';
import CallToActionSection from "@/components/home/CallToActionSection";
import AboutHeroSection from "@/components/about/AboutHeroSection";
import AboutInfraconSection from '@/components/about/AboutInfraconSection';

export default function AboutUsPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            {/* Hero Section */}
            <AboutHeroSection />

            <AboutInfraconSection />

            {/* Add specific About Us sections here */}

            {/* Reusing CTA from Home */}
            <CallToActionSection />
        </main>
    );
}
