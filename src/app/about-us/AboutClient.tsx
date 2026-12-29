import CallToActionSection from "@/components/Layout/CallToActionSection";
import AboutInfraconSection from "@/components/about/AboutInfraconSection";
import AboutOverviewSection from "@/components/about/AboutOverviewSection";
import AboutIndustriesSection from "@/components/about/AboutIndustriesSection";
import AboutGujaratInfrastructureSection from "@/components/about/AboutGujaratInfrastructureSection";
import Achievements from "@/components/ui/Achievements";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import ServicesSection from "@/components/Layout/ServicesSection";
import TestimonialsSection from "@/components/Layout/TestimonialsSection";
import ImageBanner from "@/components/ui/ImageBanner";
import { serviceData } from "@/Constant/Data";
import CertificationsSection from "@/components/about/CertificationsSection";

const aboutStatsData = [
  { value: 30, label: "Industrial Construction Experience" },
  { value: 105, label: "Projects Executed" },
  { value: 35, label: "Industrial Facilities Supported" },
  { value: 85, label: "Satisfied Clients" },
];

export default function AboutUsPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <ImageBanner
        description="Ridhish Factory Infracon is a professionally controlled business infrastructure organisation delivering better manufacturing unit answers through engineered PEB structures, industrial production, and turnkey execution. We partner with producers, logistics operators, and business builders to create facilities that are strong, scalable, and execution-ready. From idea planning to final handover, our focus stays on structural integrity, operational efficiency, and long-term cost."
        children={
          <h1 className="text-2xl sm:text-4xl md:text-5xl max-w-[90%] md:max-w-[80%] lg:max-w-[60%] font-bold text-(--text-white) mb-4 md:mb-5">
            <span className="text-(--text-white)">Your Trusted Partner in</span>
            <br></br>
            <span className="text-(--text-brand)">Industrial Excellence</span>
          </h1>
        }
        backgroundImage="/About/about-hero-bg.png"
        breadcrumbText="ABOUT US"
      />
      <AboutInfraconSection />
      <AboutOverviewSection />
      <MissionVisionSection />
      <AboutGujaratInfrastructureSection />
      <Achievements
        title="Our Achievements & Industrial Experience"
        className="w-full"
        height={"!w-62"}
        subtitle="Over the years, Ridhish Factory Infracon has supported businesses with reliable industrial infrastructure solutions."
        stats={aboutStatsData}
      />
      <CertificationsSection />
      <ServicesSection
        title="Our Industrial Construction"
        highlightTitle="Solutions"
        description="Ridhish Factory Infracon provides complete industrial infrastructure solutions for businesses requiring reliable and scalable facilities."
        services={serviceData}
      />
      <AboutIndustriesSection />
      <TestimonialsSection />
      <CallToActionSection
        title="Ready to Start your Next Project?"
        description="Get a Free Quote nowadays and construct with confidence."
        ButtonName="Get a Free Quote"
      />
    </main>
  );
}
