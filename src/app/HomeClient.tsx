import HeroSection from "@/components/home/HeroSection";
import PebManufacturerSection from "@/components/home/PebManufacturerSection";
import TrustBadgeStrip from "@/components/home/TrustBadgeStrip";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/Layout/ServicesSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import ExecutionProcessSection from "@/components/home/ExecutionProcessSection";
import HomeIndustriesSection from "@/components/home/HomeIndustriesSection";
import HomeLocationSection from "@/components/home/HomeLocationSection";
import WhatWeDoSection from "@/components/home/WhatWeDoSection";
import LeadGenerationSection from "@/components/home/LeadGenerationSection";
import TestimonialsSection from "@/components/Layout/TestimonialsSection";
import CallToActionSection from "@/components/Layout/CallToActionSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import PebFabricationCapabilitySection from "@/components/home/PebFabricationCapabilitySection";
import OperationsCentricSection from "@/components/home/OperationsCentricSection";
import Achievements from "@/components/ui/Achievements";
import { serviceData } from "@/Constant/Data";

const aboutStatsData = [
  { value: 30, label: "Industrial Construction Experience" },
  { value: 105, label: "Projects Executed" },
  { value: 35, label: "Industrial Facilities Supported" },
  { value: 85, label: "Satisfied Clients" },
];

export default function Home() {

  return (
    <main>
      <HeroSection />
      <PebManufacturerSection />
      {/* <TrustBadgeStrip /> */}
      <AboutSection />
      <Achievements
        title="Our Achievements & Industrial Experience"
        className="w-full"
        height={"!w-62"}
        subtitle="Over the years, Ridhish Factory Infracon has supported businesses with reliable industrial infrastructure solutions."
        stats={aboutStatsData}
      />
      <ServicesSection
        title="Industrial Building Solutions from"
        highlightTitle="PEB to Turnkey Execution"
        description="RF Infra supports industrial projects through specialized construction and engineering services. Each service is planned around the operational, structural and execution requirements of the facility."
        services={serviceData}
      />
      <WhyChooseUsSection />
      <PebFabricationCapabilitySection />
      <OperationsCentricSection />
      {/* <Achievements
        title="Our Achievements & Industrial Experience"
        className="w-full"
        height={"!w-62"}
        subtitle="Over the years, Ridhish Factory Infracon has supported businesses with reliable industrial infrastructure solutions."
        stats={aboutStatsData}
      /> */}
      <ProjectsSection />
      <ExecutionProcessSection />
      <HomeIndustriesSection />
      <HomeLocationSection />
      <WhatWeDoSection />
      <LeadGenerationSection />
      <TestimonialsSection />
      <CallToActionSection title="Your Trusted Partner in Industrial Construction Excellence" description="Whether you are planning a new factory, warehouse, or business enlargement, Ridhish Factory Infracon gives up-to-date execution with duty." ButtonName="Get a Free Quote" />
    </main>
  );
}
