"use client"
import React from 'react';
import ServiceDetailContentSection from '@/components/services/ServiceDetailContentSection';
import WhyChooseSection from '@/components/services/WhyChooseSection';
import CallToActionSection from '@/components/Layout/CallToActionSection';
import Banner from '@/components/ui/Banner';

export default function ServiceDetailPage() {
    const images = [
        '/Service/service-1.png',
        '/Service/service-2.png',
        '/Service/service-3.png',
        '/Service/service-4.png'
    ];

    const benefits = [
        'Faster construction time - up to 50% quicker than conventional buildings',
        'Cost-effective with reduced material waste',
        'Customizable designs for specific requirements',
        'Low maintenance requirements',
        'High structural integrity and durability'
    ];

    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            <Banner breadcrumb='OUR SERVICES'
                children={<h1 className="text-2xl sm:text-4xl md:text-5xl max-w-[90%] md:max-w-[80%] lg:max-w-[60%] font-bold leading-tight mb-4 md:mb-5">
                    <span className="text-(--text-white)">PEB Steel </span>
                    <span className="text-(--text-brand)">Buildings</span>
                </h1>}
                description='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.'
                backgroundImage="/Service/service-detail-hero-bg.png" />

            {/* Content Section with Image Gallery */}
            <ServiceDetailContentSection
                serviceName="PEB Steel Buildings"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur elit. Nulla facilisi. Suspendisse potenti. Sed id nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium."
                images={images}
            />

            {/* Why Choose Section */}
            <WhyChooseSection
                serviceName="PEB Structure"
                benefits={benefits}
            />

            <CallToActionSection />
        </main>
    );
}
