import CallToActionSection from "@/components/Layout/CallToActionSection";
import AboutInfraconSection from '@/components/about/AboutInfraconSection';
import Achievements from '@/components/ui/Achievements';
import MissionVisionSection from '@/components/about/MissionVisionSection';
import ServicesSection from '@/components/Layout/ServicesSection';
import TestimonialsSection from '@/components/Layout/TestimonialsSection';
import ImageBanner from '@/components/ui/ImageBanner';
import { Aboutservices } from "@/Constant/Data";
import CertificationsSection from "@/components/about/CertificationsSection";

export default function AboutUsPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            <ImageBanner
                description="Ridhish Factory Infracon is a professionally controlled business infrastructure organisation delivering better manufacturing unit answers through engineered PEB structures, industrial production, and turnkey execution. We partner with producers, logistics operators, and business builders to create facilities that are strong, scalable, and execution-ready. From idea planning to final handover, our focus stays on structural integrity, operational efficiency, and long-term cost."
                children={
                    <h1 className="text-2xl sm:text-4xl md:text-5xl max-w-[90%] md:max-w-[80%] lg:max-w-[60%] font-bold text-(--text-white) mb-4 md:mb-5">
                        <span className="text-(--text-white)">Your Trusted Partner in</span><br></br>
                        <span className="text-(--text-brand)">Industrial Excellence</span>
                    </h1>
                }
                backgroundImage='/About/about-hero-bg.png'
                breadcrumbText='ABOUT US' />
            <AboutInfraconSection />
            <MissionVisionSection />
            <Achievements
                title="Our Achievements"
                className="w-full"
                subtitle="We offer comprehensive pre-engineered building solutions tailored to your specific needs"
                stats={[
                    { value: 15, label: "Years of industry experience" },
                    { value: 35, label: "Facilities supported" },
                    { value: 105, label: "Projects carried out" },
                    { value: 100, label: "Happy Clients" },
                ]} />
            <ServicesSection title="Comprehensive" services={Aboutservices} />
            <TestimonialsSection />
            <CallToActionSection title="Ready to Start your Next Project?" description="Get a Free Quote nowadays and construct with confidence." ButtonName="Get a Free Quote" />
            <CertificationsSection />
        </main>
    );
}
