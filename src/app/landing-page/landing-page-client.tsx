"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import HeroSection from "@/components/LandingPage/HeroSection";
import { statsData } from "@/Constant/Data";

const ServicesAndIndustries = dynamic(
  () => import("@/components/LandingPage/ServicesAndIndustries"),
  { ssr: false }
);
const FAQSection = dynamic(() => import("@/components/Layout/FAQSection"), {
  ssr: false,
});
const CallToActionSection = dynamic(
  () => import("@/components/Layout/CallToActionSection"),
  { ssr: false }
);
const Achievements = dynamic(() => import("@/components/ui/Achievements"), {
  ssr: false,
});

const LazySection: React.FC<{ children: React.ReactNode; minHeight?: string }> = ({
  children,
  minHeight = "min-h-[200px]",
}) => {
  const [shouldRender, setShouldRender] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShouldRender(true), 3000);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return <div ref={ref}>{shouldRender ? children : <div className={minHeight} />}</div>;
};

const LandingPageClient = () => {
  const faqs = [
    {
      question: "What is the cost of PEB structure construction in Ahmedabad?",
      answer:
        "PEB structure cost depends on span, height, load requirements, roofing specification, and site conditions. We provide custom estimates after understanding your factory or warehouse needs.",
    },
    {
      question: "Do you provide turnkey factory construction services?",
      answer:
        "Yes. We offer complete turnkey industrial EPC projects, including design, civil works, PEB structure, fabrication, erection, and coordination.",
    },
    {
      question: "Which industrial areas do you serve in Gujarat?",
      answer:
        "We actively execute projects in Ahmedabad, Changodar, Sanand, Vatva GIDC, Naroda GIDC, Bavla, Dahej SEZ, Vapi, Rajkot, Vadodara, and Mehsana.",
    },
    {
      question: "How long does PEB construction take?",
      answer:
        "Most PEB projects are completed 30–50% faster than conventional construction, depending on size and complexity.",
    },
    {
      question: "Do you handle approvals and compliance?",
      answer:
        "We design structures aligned with GIDC, SEZ, and industrial compliance norms, supporting smoother approvals.",
    },
  ];

  const handleScrollToQuote = () => {
    const element = document.getElementById("quote-form-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <main>
      <HeroSection />
      <Achievements
        stats={statsData}
        className="[&_div.flex-wrap]:!grid [&_div.flex-wrap]:grid-cols-1 [&_div.flex-wrap]:md:grid-cols-3 [&_div.flex-wrap]:lg:grid-cols-4 [&_div.flex-wrap]:!gap-8 m-4 md:m-8 rounded-2xl"
        width="!w-full"
      />
      <LazySection minHeight="min-h-[400px]">
        <ServicesAndIndustries />
      </LazySection>
      <LazySection minHeight="min-h-[300px]">
        <FAQSection faqs={faqs} />
      </LazySection>
      <LazySection minHeight="min-h-[250px]">
        <CallToActionSection
          className={"lg:px-12!"}
          title="Ready to Start Your Industrial Project"
          description="Whether you are planning a factory shed, warehouse, or turnkey industrial project, Ridhish Factory Infracon delivers execution with accountability and engineering precision."
          ButtonName="Get a Free Quote Today"
          onQuoteClick={handleScrollToQuote}
        />
      </LazySection>
    </main>
  );
};

export default LandingPageClient;
