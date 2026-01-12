"use client"
import React from 'react';
import ServicesHeroSection from '@/components/services/ServicesHeroSection';
import ServicesDetailSection from '@/components/services/ServicesDetailSection';
import CallToActionSection from '@/components/home/CallToActionSection';

export default function ServicesPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            {/* Hero Section */}
            <ServicesHeroSection />

            {/* Services Detail Section */}
            <ServicesDetailSection />

            <CallToActionSection />
        </main>
    );
}
