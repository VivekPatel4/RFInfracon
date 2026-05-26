"use client";

import CallToActionSection from "@/components/Layout/CallToActionSection";
import FAQSection from "@/components/Layout/FAQSection";
import HeroSection from "@/components/Pebgujarat/HeroSection";
import ServicesAndIndustries from "@/components/Pebgujarat/ServicesAndIndustries";
import Achievements from "@/components/ui/Achievements";
import { statsData } from "@/Constant/Data";

const PebGujaratClient = () => {
  const faqs = [
    {
      question: "What is the cost of a PEB building in Ahmedabad?",
      answer:
        "PEB building cost depends on span size, building height, structural load requirements, roofing specifications, crane systems, and industrial usage requirements. Every industrial project is different, so pricing is usually estimated after understanding the operational and structural needs.",
    },
    {
      question: "Do you provide complete PEB execution or only fabrication?",
      answer:
        "We provide complete turnkey PEB execution including structural design, steel fabrication, civil integration, roofing, cladding, and erection support. This helps reduce coordination gaps and improves overall project efficiency.",
    },
    {
      question: "Why are industries shifting toward PEB structures in Gujarat?",
      answer:
        "Industries across Gujarat are moving toward PEB structures because they offer faster construction, future scalability, better space optimization, and lower long-term maintenance compared to conventional construction systems.",
    },
    {
      question: "Can PEB buildings support heavy machinery and crane systems?",
      answer:
        "Yes. Our PEB structures are engineered according to project-specific industrial requirements including crane load capacity, heavy machinery support, mezzanine integration, ventilation systems, and operational workflow planning.",
    },
    {
      question: "Is PEB suitable for warehouse and logistics infrastructure?",
      answer:
        "Yes. PEB buildings are highly preferred for warehouse and logistics projects because they provide large clear spans, faster execution, higher storage flexibility, and better movement efficiency for industrial operations.",
    },
    {
      question: "How much time does industrial PEB construction usually take?",
      answer:
        "PEB construction is generally much faster than traditional RCC construction because structural components are fabricated in advance. The actual timeline depends on project size, span, complexity, and site readiness.",
    },
    {
      question: "Can PEB structures be expanded in the future?",
      answer:
        "Yes. One of the biggest advantages of PEB systems is flexibility for future expansion. Additional bays, mezzanine floors, storage areas, or operational sections can be integrated with minimal structural disruption.",
    },
    {
      question: "Which industrial areas do you commonly serve in Gujarat?",
      answer:
        "We execute industrial projects across Ahmedabad, Sanand, Changodar, Vatva GIDC, Naroda GIDC, Bavla, Dahej SEZ, Vapi, Rajkot, Vadodara, Mehsana, and surrounding industrial zones across Gujarat.",
    },
    {
      question: "How is PEB better than traditional RCC construction?",
      answer:
        "PEB structures offer faster execution, optimized steel usage, lighter structural load, better layout flexibility, and easier future expansion. This makes them highly suitable for modern industrial and warehouse infrastructure.",
    },
    {
      question:
        "Do you customize PEB structures according to factory operations?",
      answer:
        "Yes. Every industrial project is customized based on machinery layout, production workflow, ventilation planning, movement requirements, operational safety, and future scalability needs.",
    },
    {
      question: "What industries commonly use pre engineered steel buildings?",
      answer:
        "PEB structures are widely used in manufacturing, warehousing, logistics, engineering, pharma, food processing, textile, fabrication, and industrial processing sectors.",
    },
    {
      question:
        "Why choose Ridhish Factory Infracon for industrial PEB projects?",
      answer:
        "We focus on practical industrial execution, not just fabrication. Our approach combines engineering, fabrication quality, execution planning, and industrial workflow understanding to deliver infrastructure that performs efficiently for long-term industrial operations.",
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
      <ServicesAndIndustries />
      <FAQSection faqs={faqs} />
      <CallToActionSection
        className={"lg:px-12!"}
        title="Planning a PEB Structure Project?"
        description="Get expert steering for PEB manufacturing unit buildings, warehouses, or business sheds in Ahmedabad & Gujarat."
        ButtonName="Get Free PEB Consultation"
        onQuoteClick={handleScrollToQuote}
      />
    </main>
  );
};

export default PebGujaratClient;
