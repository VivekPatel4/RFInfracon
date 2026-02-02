"use client";

import CallToActionSection from "@/components/Layout/CallToActionSection";
import FAQSection from "@/components/Layout/FAQSection";
import HeroSection from "@/components/Pebgujarat/HeroSection";
import ServicesAndIndustries from "@/components/Pebgujarat/ServicesAndIndustries";
import Achievements from "@/components/ui/Achievements";
import FloatingContactButtons from "@/components/Layout/FloatingContactButtons";

const page = () => {

  const achievementStats = [
    { value: 15, label: 'Years Experience' },
    { value: 35, label: 'Manufacturing Capacity' },
    { value: 105, label: 'Industrial Projects' },
    { value: 100, label: 'Happy Clients' },
  ];

  const faqs = [
    {
      question: 'What is the fee for a PEB shape in Ahmedabad?',
      answer: 'PEB price relies on span, top, load layout, and usage. We provide venture-specific estimates after the requirement discussion.'
    },
    {
      question: 'Do you manufacture PEB systems in-house?',
      answer: 'Yes, we\'ve got in-house fabrication to ensure first-rate pace and value manipulation control.'
    },
    {
      question: 'Is PEB suitable for manufacturing facility growth?',
      answer: 'Yes. PEB homes are ideal for instant enlargement with minimum disruption.'
    },
    {
      question: 'Can PEB buildings aid heavy equipment and cranes?',
      answer: 'Yes. Our PEB systems are engineered for equipment loads, crane systems, ventilation, and commercial operations, primarily based on challenge requirements.'
    },
    {
      question: 'Is PEB creation permitted in GIDC and SEZ regions?',
      answer: 'Yes. PEB buildings are broadly accepted in GIDCs and SEZs. Our team is experienced with neighborhood compliance and execution norms.'
    },
    {
      question: 'Do you offer custom-designed PEB designs?',
      answer: 'Absolutely. Every PEB shape is custom-designed primarily based on span, height, use, load conditions, and future expansion needs.'
    },
    {
      question: 'Is PEB creation appropriate for warehouse and logistics initiatives?',
      answer: 'Yes. PEB is the preferred choice for warehouses due to its large, clear spans, rapid construction, and flexible design.'
    },
    {
      question: 'Do you execute PEB initiatives outside Ahmedabad?',
      answer: 'Yes. We execute PEB tasks across Gujarat, together with Dahej, Vapi, Rajkot, Vadodara, Bavla, and Mehsana.'
    }
  ];

  const handleScrollToQuote = () => {
    const element = document.getElementById('quote-form-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <main>
      <HeroSection />
      <Achievements
        stats={achievementStats}
        className="[&_div.flex-wrap]:!grid [&_div.flex-wrap]:grid-cols-1 [&_div.flex-wrap]:md:grid-cols-3 [&_div.flex-wrap]:lg:grid-cols-4 [&_div.flex-wrap]:!gap-8 m-4 md:m-8 rounded-2xl"
        width="!w-full !rounded-xl"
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
      <FloatingContactButtons />
    </main>
  )
}

export default page