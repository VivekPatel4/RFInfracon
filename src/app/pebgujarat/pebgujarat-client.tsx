"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import HeroSection from "@/components/Pebgujarat/HeroSection";
import { statsData } from "@/Constant/Data";

const ServicesAndIndustries = dynamic(
  () => import("@/components/Pebgujarat/ServicesAndIndustries"),
  { ssr: false },
);
const FAQSection = dynamic(() => import("@/components/Layout/FAQSection"), {
  ssr: false,
});
const CallToActionSection = dynamic(
  () => import("@/components/Layout/CallToActionSection"),
  { ssr: false },
);
const Achievements = dynamic(() => import("@/components/ui/Achievements"), {
  ssr: false,
});
const ProjectsSection = dynamic(
  () => import("@/components/Pebgujarat/ProjectsSection"),
  { ssr: false },
);
const TrustedBusinessesSection = dynamic(
  () => import("@/components/Pebgujarat/TrustedBusinessesSection"),
  { ssr: false },
);
const PebOverviewCards = dynamic(
  () => import("@/components/Pebgujarat/PebOverviewCards"),
  { ssr: false },
);
const PebBuildingSolutionsCards = dynamic(
  () => import("@/components/Pebgujarat/PebBuildingSolutionsCards"),
  { ssr: false },
);
const ManufacturingAndExecution = dynamic(
  () => import("@/components/Pebgujarat/ManufacturingAndExecution"),
  { ssr: false },
);
const IndustriesAndCorridors = dynamic(
  () => import("@/components/Pebgujarat/IndustriesAndCorridors"),
  { ssr: false },
);

const LazySection: React.FC<{
  children: React.ReactNode;
  minHeight?: string;
}> = ({ children, minHeight = "min-h-[200px]" }) => {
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
      { rootMargin: "300px" },
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref}>
      {shouldRender ? children : <div className={minHeight} />}
    </div>
  );
};

const PebGujaratClient = () => {
  const faqs = [
    {
      question:
        "What is the difference between a PEB structure company and a PEB manufacturer?",
      answer:
        "A PEB manufacturer primarily fabricates structural steel components, while a PEB structure company may support a wider scope that includes requirement assessment, structural planning, fabrication, roofing, cladding, erection and project coordination.\nRF Infracon supports both manufacturing and coordinated project execution depending on the agreed scope.",
    },
    {
      question: "How should I compare PEB manufacturers?",
      answer:
        "When comparing PEB manufacturers, review their manufacturing facility, fabrication capacity, engineering support, quality-control process, completed projects, site-execution ability and experience with similar industrial buildings.\nPrice should be compared only after confirming that the technical specifications and project scope are equivalent.",
    },
    {
      question: "Are you a PEB structure manufacturer in Ahmedabad?",
      answer:
        "Yes. RF Infracon operates from Ahmedabad and supports PEB factory, warehouse, industrial shed and expansion projects across Ahmedabad and nearby industrial areas.",
    },
    {
      question: "Are you a PEB structure manufacturer in Gujarat?",
      answer:
        "Yes. RF Infracon supports industrial PEB projects across Gujarat through structural planning, steel fabrication, quality coordination and on-site execution.",
    },
    {
      question: "Do you work as a PEB shed manufacturer?",
      answer:
        "Yes. We provide PEB shed solutions for factories, production units, storage facilities, workshops, engineering units and industrial expansions.\nEach shed is planned according to the required dimensions, machinery layout, crane needs, roofing, ventilation and future expansion requirements.",
    },
    {
      question: "What information is required for a preliminary PEB budget?",
      answer:
        "The most useful details include:\n• Project location\n• Intended building use\n• Approximate area\n• Required length, width and height\n• Crane requirement\n• Mezzanine requirement\n• Roofing preference\n• Target timeline\n• Available drawings",
    },
    {
      question: "What is the cost of a PEB building in Ahmedabad?",
      answer:
        "PEB cost depends on building area, span, height, structural loads, crane requirements, roofing, cladding, insulation, foundations, project location and execution scope.\nA preliminary budget can be discussed only after reviewing the project requirement.",
    },
    {
      question: "Do you provide complete PEB execution or only fabrication?",
      answer:
        "Depending on the agreed scope, RF Infracon can support structural design coordination, steel fabrication, civil integration, roofing, cladding and on-site erection.\nThe exact inclusions and responsibilities are defined during the quotation stage.",
    },
    {
      question: "Can PEB structures support EOT cranes?",
      answer:
        "PEB structures can be designed for overhead crane requirements when the crane capacity, operating class, span, loads and technical specifications are considered during structural design.",
    },
    {
      question: "Can a PEB structure include a mezzanine floor?",
      answer:
        "Yes. A mezzanine can be integrated when its intended use, loading, access, layout and structural-support requirements are included in the design.",
    },
    {
      question: "Can a PEB factory or warehouse be expanded later?",
      answer:
        "PEB structures can often be planned for future expansion through additional bays, side extensions or other modifications.\nFuture expansion should be discussed during the initial planning stage.",
    },
    {
      question: "How long does PEB construction take?",
      answer:
        "The timeline depends on design approval, project size, structural complexity, material availability, site readiness, foundation progress and erection conditions.\nA project-specific timeline should be provided after reviewing the complete requirement.",
    },
    {
      question: "Which industries commonly use PEB buildings?",
      answer:
        "PEB structures are commonly used in manufacturing, warehousing, logistics, engineering, automotive, pharma, food processing, textile, fabrication and industrial processing.",
    },
    {
      question: "Which locations do you serve?",
      answer:
        "RF Infracon supports projects across Ahmedabad, Sanand, Changodar, Vatva, Naroda, Bavla, Mehsana, Dahej, Vapi, Rajkot, Vadodara and other industrial locations across Gujarat.",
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
        <ProjectsSection />
      </LazySection>
      {/* <LazySection minHeight="min-h-[250px]">
        <TrustedBusinessesSection />
      </LazySection> */}
      <LazySection minHeight="min-h-[400px]">
        <PebOverviewCards />
      </LazySection>
      <LazySection minHeight="min-h-[400px]">
        <PebBuildingSolutionsCards />
      </LazySection>
      <LazySection minHeight="min-h-[400px]">
        <ManufacturingAndExecution />
      </LazySection>
      <LazySection minHeight="min-h-[400px]">
        <IndustriesAndCorridors />
      </LazySection>
      <LazySection minHeight="min-h-[500px]">
        <ServicesAndIndustries />
      </LazySection>
      <LazySection minHeight="min-h-[400px]">
        <FAQSection faqs={faqs} />
      </LazySection>
      <LazySection minHeight="min-h-[300px]">
        <CallToActionSection
          className={"lg:px-12!"}
          title="Planning a PEB Structure Project?"
          description="Get expert steering for PEB manufacturing unit buildings, warehouses, or business sheds in Ahmedabad & Gujarat."
          ButtonName="Get Free PEB Consultation"
          onQuoteClick={handleScrollToQuote}
        />
      </LazySection>
    </main>
  );
};

export default PebGujaratClient;
