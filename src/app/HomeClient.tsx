import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/Layout/ServicesSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import WhatWeDoSection from "@/components/home/WhatWeDoSection";
import TestimonialsSection from "@/components/Layout/TestimonialsSection";
import CallToActionSection from "@/components/Layout/CallToActionSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import TrustedPartnerSection from "@/components/home/TrustedPartnerSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <TrustedPartnerSection />
      <ProjectsSection />
      <WhatWeDoSection />
      <TestimonialsSection />
      <CallToActionSection />
    </main>
  );
}
