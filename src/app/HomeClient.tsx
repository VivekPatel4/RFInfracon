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

  const services = [
    {
      id: '1',
      title: 'PEB Steel Buildings',
      description: 'High-overall performance pre-engineered homes designed for factories, warehouses, and commercial devices. Optimized spans, speedy erection, and long carrier lifestyles.',
      isActive: false,
      White_img: "/home/serviceIcons/white_icon1.png",
      Red_img: "/home/serviceIcons/icon1.svg"
    },
    {
      id: '2',
      title: 'Industrial Shed Construction',
      description: 'Heavy-duty manufacturing facility sheds are engineered for machinery loads, air flow, crane structures, and operational motion.',
      isActive: false,
      White_img: "/home/serviceIcons/white_icon2.png",
      Red_img: "/home/serviceIcons/red_icon2.png"
    },
    {
      id: '3',
      title: 'Warehouse Construction',
      description: 'PEB warehouses with optimized column spacing, high-strength flooring, and scalable layouts for logistics and storage operations.',
      isActive: false,
      White_img: "/home/serviceIcons/white_icon3.png",
      Red_img: "/home/serviceIcons/icon3.png"
    },
    {
      id: '4',
      title: 'Civil Construction & RCC Works',
      description: 'Foundations, pedestals, plinth beams, flooring, and RCC structures integrated seamlessly with steel systems.',
      isActive: false,
      White_img: "/home/serviceIcons/white_icon4.png",
      Red_img: "/home/serviceIcons/icon4.png"
    },
    {
      id: '5',
      title: 'Turnkey Industrial EPC Projects',
      description: 'Complete factory execution, including planning, civil works, PEB structure, fabrication, erection, and project coordination.',
      isActive: false,
      White_img: "/home/serviceIcons/white_icon5.png",
      Red_img: "/home/serviceIcons/icon5.png"
    },
    {
      id: '6',
      title: 'Structural Steel Fabrication',
      description: 'In-house fabrication of primary frames, secondary members, mezzanine floors, staircases, and platforms.',
      isActive: false,
      White_img: "/home/serviceIcons/white_icon6.png",
      Red_img: "/home/serviceIcons/icon6.png"
    },
    {
      id: '7',
      title: 'Precast Boundary Walls',
      description: 'Precast boundary walls are prefabricated concrete panels manufactured under controlled conditions and installed on-site. These panels are securely placed between precast or RCC columns, eliminating the need for conventional brickwork and enabling faster, cleaner construction.',
      isActive: false,
      White_img: "/home/serviceIcons/white_icon7.png",
      Red_img: "/home/serviceIcons/icon7.png"
    },
    {
      id: '8',
      title: 'Prefab Building Solutions',
      description: 'Fast-deploy prefabricated solutions for industrial offices, utility blocks, and expansion facilities.',
      isActive: false,
      White_img: "/home/serviceIcons/white_icon8.png",
      Red_img: "/home/serviceIcons/icon8.png"
    }
  ];

  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection title="Our Industrial Construction" services={services} />
      <WhyChooseUsSection />
      <TrustedPartnerSection />
      <ProjectsSection />
      <WhatWeDoSection />
      <TestimonialsSection />
      <CallToActionSection title="Your Trusted Partner in Industrial Construction Excellence" description="Whether you are planning a new factory, warehouse, or business enlargement, Ridhish Factory Infracon gives up-to-date execution with duty." ButtonName="Get a Free Quote" />
    </main>
  );
}
