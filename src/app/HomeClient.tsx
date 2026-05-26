import HeroSection from "@/components/home/HeroSection";
import TrustBadgeStrip from "@/components/home/TrustBadgeStrip";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/Layout/ServicesSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import WhatWeDoSection from "@/components/home/WhatWeDoSection";
import TestimonialsSection from "@/components/Layout/TestimonialsSection";
import CallToActionSection from "@/components/Layout/CallToActionSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import TrustedPartnerSection from "@/components/home/TrustedPartnerSection";
import { serviceData } from "@/Constant/Data";

export default function Home() {

  return (
    <main>
      <HeroSection />
      {/* <TrustBadgeStrip /> */}
      <AboutSection />
      <ServicesSection title="Our Industrial Construction" services={serviceData} />
      <WhyChooseUsSection />
      <TrustedPartnerSection />
      <ProjectsSection />
      <WhatWeDoSection />
      <TestimonialsSection />
      <CallToActionSection title="Your Trusted Partner in Industrial Construction Excellence" description="Whether you are planning a new factory, warehouse, or business enlargement, Ridhish Factory Infracon gives up-to-date execution with duty." ButtonName="Get a Free Quote" />
    </main>
  );
}
