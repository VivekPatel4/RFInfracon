"use client";

import React from 'react'
import HeroSection from '@/components/LandingPage/HeroSection'
import Achievements from '@/components/ui/Achievements'
import CallToActionSection from '@/components/Layout/CallToActionSection';
import FAQSection from '@/components/Layout/FAQSection';
import ServicesAndIndustries from '@/components/LandingPage/ServicesAndIndustries';
import FloatingContactButtons from '@/components/Layout/FloatingContactButtons';

const page = () => {

  const achievementStats = [
    { value: 15, label: 'Years Experience' },
    { value: 35, label: 'Manufacturing Capacity' },
    { value: 105, label: 'Industrial Projects' },
    { value: 85, label: 'Happy Clients' },
    // { value: 85, label: 'Certifications & Compliance Standards' }
  ];

  const faqs = [
    {
      question: 'What is the cost of PEB structure construction in Ahmedabad?',
      answer: 'PEB structure cost depends on span, height, load requirements, roofing specification, and site conditions. We provide custom estimates after understanding your factory or warehouse needs.'
    },
    {
      question: 'Do you provide turnkey factory construction services?',
      answer: 'Yes. We offer complete turnkey industrial EPC projects, including design, civil works, PEB structure, fabrication, erection, and coordination.'
    },
    {
      question: 'Which industrial areas do you serve in Gujarat?',
      answer: 'We actively execute projects in Ahmedabad, Changodar, Sanand, Vatva GIDC, Naroda GIDC, Bavla, Dahej SEZ, Vapi, Rajkot, Vadodara, and Mehsana.'
    },
    {
      question: 'How long does PEB construction take?',
      answer: 'Most PEB projects are completed 30–50% faster than conventional construction, depending on size and complexity.'
    },
    {
      question: 'Do you handle approvals and compliance?',
      answer: 'We design structures aligned with GIDC, SEZ, and industrial compliance norms, supporting smoother approvals.'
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
        title='Ready to Start Your Industrial Project'
        description='Whether you are planning a factory shed, warehouse, or turnkey industrial project, Ridhish Factory Infracon delivers execution with accountability and engineering precision.'
        ButtonName='Get a Free Quote Today'
        onQuoteClick={handleScrollToQuote}
      />
      <FloatingContactButtons />
    </main>
  )
}

export default page