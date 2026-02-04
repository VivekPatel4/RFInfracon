"use client"
import React from 'react';
import ServicesDetailSection from '@/components/services/ServicesDetailSection';
import CallToActionSection from '@/components/Layout/CallToActionSection';
import ImageBanner from '@/components/ui/ImageBanner';

export default function ServicesPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            <ImageBanner
                backgroundImage="/Service/Services-bg.jpg"
                breadcrumbText='OUR SERVICES'
                children={<h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-white) mb-3 sm:mb-4 md:mb-2 max-w-full md:max-w-[80%] lg:max-w-[60%]">
                    Comprehensive Industrial <br />
                    <span className="text-(--text-brand)">Construction Solutions</span>
                </h1>}
                description='We deliver high-performance industrial construction solutions with a focus on strength, speed, and efficiency. Our services include PEB steel buildings, industrial sheds, warehouses, precast systems, and turnkey EPC projects. Each project is engineered for precision, durability, and long-term reliability.'
            />
            <ServicesDetailSection />
            <CallToActionSection />
        </main>
    );
}
