"use client"
import React from 'react';
import CallToActionSection from "@/components/home/CallToActionSection";
import AboutHeroSection from "@/components/about/AboutHeroSection";
import AboutInfraconSection from '@/components/about/AboutInfraconSection';
import Achievements from '@/components/UI/Achievements';
import MissionVisionSection from '@/components/about/MissionVisionSection';
import ServicesSection from '@/components/about/ServicesSection';
import TestimonialsSection from '@/components/about/TestimonialsSection';

export default function AboutUsPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            {/* Hero Section */}
            <AboutHeroSection />

            <AboutInfraconSection />

            <MissionVisionSection />

            <ServicesSection />

            <TestimonialsSection />

            {/* Add specific About Us sections here */}

            {/* Reusing CTA from Home */}
            <CallToActionSection />
            <Achievements stats={[
                { value: 8, label: "Industries Served" },
                { value: 35, label: "Projects Delivered" },
                { value: 85, label: "Client Satisfaction" },
                { value: 85, label: "Client Satisfaction" },
            ]} />
        </main>
    );
}
