"use client"
import HeroSection from "@/components/Layout/HeroSection";
import AboutSection from "@/components/Layout/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import WhatWeDoSection from "@/components/home/WhatWeDoSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CallToActionSection from "@/components/home/CallToActionSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import TrustedPartnerSection from "@/components/home/TrustedPartnerSection";
import { useEffect } from "react";
import { fetchContactInfo } from "@/store/Slice/contactInfoSlice";
import { useAppDispatch } from "@/store/hooks";

export default function Home() {

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchContactInfo());
  }, []);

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
