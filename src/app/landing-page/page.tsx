import React from 'react'
import HeroSection from '@/components/LandingPage/HeroSection'
import Achievements from '@/components/ui/Achievements'
import CallToActionSection from '@/components/Layout/CallToActionSection';
import FAQSection from '@/components/Layout/FAQSection';
import ServicesAndIndustries from '@/components/LandingPage/ServicesAndIndustries';

const page = () => {

  const achievementStats = [
    { value: 8, label: 'Industries Served' },
    { value: 8, label: 'Industries Served' },
    { value: 8, label: 'Industries Served' },
    { value: 35, label: 'Projects Delivered' },
    { value: 85, label: 'Client Satisfaction' }
  ];

  const faqs = [
    {
      question: 'What is the typical construction timeline for a manufacturing facility?',
      answer: 'Construction timelines vary based on project size and complexity, but typically range from 4-8 months for standard manufacturing facilities. Our pre-engineered approach significantly reduces construction time compared to conventional methods.'
    },
    {
      question: 'Can the building be expanded in the future?',
      answer: 'Yes, our PEB structures are designed with future expansion in mind. We can easily add bays, extend the length, or increase the height of your facility as your business grows.'
    },
    {
      question: 'What crane capacities can be accommodated?',
      answer: 'Our structures can support crane capacities ranging from 5 tons to 50+ tons, with custom engineering available for specialized requirements. We integrate crane support systems directly into the building design.'
    },
    {
      question: 'Are these buildings suitable for heavy machinery?',
      answer: 'Absolutely. Our manufacturing facilities are specifically designed to accommodate heavy machinery, with reinforced foundations, proper load distribution, and adequate floor loading capacity.'
    }
  ];

  return (
    <main>
      <HeroSection />
      <ServicesAndIndustries />
      <FAQSection faqs={faqs} />
      <CallToActionSection className={"lg:px-12!"} />
    </main>
  )
}

export default page