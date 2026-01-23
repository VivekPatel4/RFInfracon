"use client"
import CallToActionSection from "@/components/Layout/CallToActionSection";
import AboutInfraconSection from '@/components/about/AboutInfraconSection';
import Achievements from '@/components/ui/Achievements';
import MissionVisionSection from '@/components/about/MissionVisionSection';
import ServicesSection from '@/components/Layout/ServicesSection';
import TestimonialsSection from '@/components/Layout/TestimonialsSection';
import ImageBanner from '@/components/ui/ImageBanner';

export default function AboutUsPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            <ImageBanner
                description=" Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium."
                children={
                    <h1 className="text-2xl sm:text-4xl md:text-5xl max-w-[90%] md:max-w-[80%] lg:max-w-[60%] font-bold text-(--text-white) mb-4 md:mb-5">
                        <span className="text-(--text-white)">Your Trusted Partner in</span><br></br>
                        <span className="text-(--text-brand)">Industrial Excellence</span>
                    </h1>
                }
                backgroundImage='/About/about-hero-bg.png'
                breadcrumbText='About Us' />
            <AboutInfraconSection />
            <MissionVisionSection />
            <Achievements
                title="Our Achievements"
                className="w-full"
                subtitle="We offer comprehensive pre-engineered building solutions tailored to your specific needs"
                stats={[
                    { value: 8, label: "Industries Served" },
                    { value: 35, label: "Projects Delivered" },
                    { value: 85, label: "Client Satisfaction" },
                    { value: 85, label: "Client Satisfaction" },
                ]} />
            <ServicesSection />
            <TestimonialsSection />
            <CallToActionSection />
        </main>
    );
}
