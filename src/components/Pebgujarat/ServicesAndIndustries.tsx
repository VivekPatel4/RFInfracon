"use client";

import React, { useEffect, useState } from "react";
import {
  Building2,
  Warehouse,
  Factory,
  Ruler,
  Hammer,
  ClipboardList,
  Compass,
  Wrench,
  ShieldCheck,
  Wind,
  TrendingUp,
  MapPin,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchContactInfo } from "@/store/Slice/contactInfoSlice";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatPhoneNumber, handleEmailClick } from "@/utils/utils";

const IndustryCard = ({
  industry,
  isActive,
}: {
  industry: { title: string; image: string; description: string };
  isActive: boolean;
}) => {
  return (
    <div className="relative w-full h-[450px] pb-10 group flex flex-col items-center">
      {/* Image Container with deep rounded corners and overflow hidden */}
      <div className="relative w-full h-[calc(100%-32px)] rounded-xl overflow-hidden shadow-lg transition-all duration-500 border border-(--border-gray)">
        <Image
          src={industry.image}
          alt={industry.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Subtle dark overlay for rich image contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
      </div>

      {/* Floating Centered Badge overlapping the bottom boundary - with fixed height and width */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[90%] h-[90px] z-20 transition-all duration-300">
        <div
          className={`w-full h-full flex items-center justify-center px-4 rounded-xl text-center border border-black/10 transition-all duration-500 ease-in-out
            ${
              isActive
                ? "bg-[var(--primary-background)] text-white"
                : "bg-white text-(--text-secondary) group-hover:bg-[var(--primary-background)] group-hover:text-white"
            }`}
        >
          <span className="font-play font-bold text-base md:text-[17px] tracking-wide leading-snug">
            {industry.title}
          </span>
        </div>
      </div>
    </div>
  );
};

const ServicesAndIndustries = () => {
  const dispatch = useAppDispatch();
  const { contactInfo } = useAppSelector((state) => state.contactInfo);
  const contactData = contactInfo?.[0];

  const [prevEl1, setPrevEl1] = useState<HTMLButtonElement | null>(null);
  const [nextEl1, setNextEl1] = useState<HTMLButtonElement | null>(null);
  const [prevEl2, setPrevEl2] = useState<HTMLButtonElement | null>(null);
  const [nextEl2, setNextEl2] = useState<HTMLButtonElement | null>(null);
  const [prevEl3, setPrevEl3] = useState<HTMLButtonElement | null>(null);
  const [nextEl3, setNextEl3] = useState<HTMLButtonElement | null>(null);
  const [paginationEl3, setPaginationEl3] = useState<HTMLDivElement | null>(
    null,
  );

  useEffect(() => {
    dispatch(fetchContactInfo());
  }, [dispatch]);

  //   const services = [
  //     {
  //       icon: <Building2 className="w-6 h-6 text-(--text-white)" />,
  //       title: "Pre-Engineered Buildings",
  //     },
  //     {
  //       icon: <Warehouse className="w-6 h-6 text-(--text-white)" />,
  //       title: "Warehouse PEB Structures",
  //     },
  //     {
  //       icon: <Factory className="w-6 h-6 text-(--text-white)" />,
  //       title: "Factory & Manufacturing Units",
  //     },
  //     {
  //       icon: <Ruler className="w-6 h-6 text-(--text-white)" />,
  //       title: "Turnkey Design, Fabrication & Erection",
  //     },
  //   ];

  const RealPEBProjects = [
    {
      title: "Warehouse construction",
      image: "/industrial-served/manufacturing.png",
      description:
        "Custom-designed manufacturing facilities, factories, and assembly plants.",
    },
    {
      title: "Factory shed execution",
      image: "/industrial-served/General-Warehouse-Industry.png",
      description:
        "High-capacity warehouse structures, logistics hubs, and distribution centers.",
    },
    {
      title: "Fabrication yard",
      image: "/industrial-served/Fabrication.png",
      description:
        "Heavy-duty engineering workshops, metal fabrication units, and industrial sheds.",
    },
    {
      title: "Crane erection work",
      image: "/industrial-served/future-industrial.png",
      description:
        "Modern steel commercial complexes, utility buildings, and public infrastructure.",
    },
    {
      title: "Roofing & cladding installation",
      image: "/industrial-served/cold-storage.png",
      description:
        "Specialized temperature-controlled PEB buildings for pharma, agriculture, and food preservation.",
    },
    {
      title: "Manufacturing unit structures",
      image: "/industrial-served/Food.png",
      description:
        "Hygienic and structurally optimized processing plants for the agricultural and food industries.",
    },
  ];

  const PEBBuildingSolutions = [
    {
      icon: <Building2 className="w-8 h-8 text-(--primary-background)" />,
      title: "PEB Factory Buildings",
      description:
        "Industrial PEB buildings are engineered for production units, engineering plants, fabrication facilities, and manufacturing operations requiring heavy-load structural support.",
    },
    {
      icon: <Warehouse className="w-8 h-8 text-(--primary-background)" />,
      title: "PEB Warehouses",
      description:
        "Large clear-span warehouse structures designed for logistics operations, industrial storage, and material movement efficiency.",
    },
    {
      icon: <Factory className="w-8 h-8 text-(--primary-background)" />,
      title: "Industrial Shed Construction",
      description:
        "Heavy-duty industrial sheds built using modern PEB systems for faster execution and scalable infrastructure planning.",
    },
    {
      icon: <Hammer className="w-8 h-8 text-(--primary-background)" />,
      title: "Turnkey PEB Projects",
      description:
        "Complete execution support, including PEB design, steel fabrication, civil work, roofing, cladding, and structural erection.",
    },
  ];

  const realProjectImages = [
    { src: "/landing-page/image2.png", alt: "Real project - Image 1" },
    { src: "/landing-page/Product.jpg", alt: "Real project - Image 2" },
    {
      src: "/landing-page/Applications-of-Our-PEB-Products.png",
      alt: "Real project - Image 3",
    },
    {
      src: "/landing-page/Primary-Frames.png",
      alt: "Real project - Image 4",
    },
    {
      src: "/landing-page/Steel-Buildings-Designed.jpg",
      alt: "Real project - Image 5",
    },
  ];

  const manufacturingUnitImages = [
    { src: "/landing-page/image1.jpg", alt: "Manufacturing unit - Image 1" },
    {
      src: "/landing-page/Wall-Cladding-Panels.png",
      alt: "Manufacturing unit - Image 2",
    },
    {
      src: "/landing-page/a-Staircases-Platforms.png",
      alt: "Manufacturing unit - Image 3",
    },
    {
      src: "/landing-page/1770703380216-193144508.jpg",
      alt: "Manufacturing unit - Image 4",
    },
    {
      src: "/landing-page/Building-Solutions.jpg",
      alt: "Manufacturing unit - Image 5",
    },
  ];

  const steps = [
    {
      step: "Step 1",
      title: "operational workflow",
      description: "",
      icon: <ClipboardList className="w-12 h-12" />,
    },
    {
      step: "Step 2",
      title: "machinery support",
      description: "",
      icon: <Wrench className="w-12 h-12" />,
    },
    {
      step: "Step 3",
      title: "ventilation planning",
      description: "",
      icon: <Wind className="w-12 h-12" />,
    },
    {
      step: "Step 4",
      title: "future expansion",
      description: "",
      icon: <TrendingUp className="w-12 h-12" />,
    },
    {
      step: "Step 5",
      title: "industrial durability",
      description: "",
      icon: <ShieldCheck className="w-12 h-12" />,
    },
  ];

  const WhyBusinessesChooses = [
    {
      icon: <Factory className="w-6 h-6 text-(--text-white)" />,
      title: "In-house PEB fabrication & engineering",
    },
    {
      icon: <Compass className="w-6 h-6 text-(--text-white)" />,
      title: "Practical industrial planning approach",
    },
    {
      icon: <MapPin className="w-6 h-6 text-(--text-white)" />,
      title: "Experience across Gujarat industrial zones",
    },
    {
      icon: <Zap className="w-6 h-6 text-(--text-white)" />,
      title: "Faster project coordination",
    },
    {
      icon: <Building2 className="w-6 h-6 text-(--text-white)" />,
      title: "Strong understanding of GIDC & SEZ execution",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-(--text-white)" />,
      title: "Future expansion-focused structure planning",
    },
  ];

  return (
    <section className="w-full max-w-screen-2xl mx-auto px-4 md:px-12 py-12 font-sans text-(--text-secondary)">
      {/* Services Row */}
      {/* <h2 className="text-center text-3xl font-bold mb-8 font-play">
        Our Industrial Construction Services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center items-center gap-6 mb-16">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative bg-(--bg-primary) border border-(--bg-brand-soft) shadow-sm rounded-lg p-4 flex items-center gap-3 transition-all duration-300 group overflow-hidden isolate before:absolute before:inset-0 before:bg-[#ba2028] before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out before:z-[-1] hover:before:scale-x-100 hover:shadow-[0px_0px_5.9px_-1px_#B5272C] hover:-translate-y-1"
          >
            <div className="bg-(--primary-background) p-2 rounded shrink-0 group-hover:bg-white transition-colors duration-300">
              {React.cloneElement(service.icon as React.ReactElement<any>, {
                className:
                  "w-6 h-6 text-white group-hover:text-[#ba2028] transition-colors duration-300",
              })}
            </div>
            <div className="text-sm font-bold leading-tight text-(--text-secondary) group-hover:text-white transition-colors duration-300">
              <div className="block">{service.title}</div>
            </div>
          </div>
        ))}
      </div> */}

      {/* Real PEB Projects Executed Across Gujarat */}
      <div className="mb-16">
        <div className="text-center mb-16 space-y-4 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl font-bold font-play text-(--text-secondary)">
            Real PEB Projects Executed Across Gujarat
          </h2>
          <p className="max-w-7xl font-opensans mx-auto text-(--text-secondary) text-lg">
            Industrial clients don’t trust renders; they trust execution. That’s
            why we showcase real project visuals from active industrial sites
            across Ahmedabad, Sanand, Changodar, Vatva GIDC, Dahej, Rajkot, and
            Vapi. From heavy steel structures and warehouse sheds to factory
            roofing and structural erection, every image reflects actual
            on-ground execution.
          </p>
        </div>

        {RealPEBProjects.length > 4 ? (
          <div className="relative px-0 md:px-4 group/slider">
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1320: { slidesPerView: 4 },
              }}
              navigation={{
                prevEl: prevEl3,
                nextEl: nextEl3,
              }}
              pagination={{
                clickable: true,
                el: paginationEl3,
              }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              className="w-full"
            >
              {RealPEBProjects.map((industry, index) => (
                <SwiperSlide key={index}>
                  <IndustryCard industry={industry} isActive={false} />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom external pagination container to place dots further down */}
            <div
              ref={setPaginationEl3}
              className="swiper-pagination !static flex justify-center gap-2 mt-4"
              style={
                {
                  "--swiper-pagination-color": "#ba2028",
                } as React.CSSProperties
              }
            />

            {/* Custom Arrows for Industries Slider */}
            <button
              ref={setPrevEl3}
              className="absolute left-[-16px] lg:left-[-24px] top-[45%] -translate-y-1/2 z-10 w-11 h-11 hidden sm:flex items-center justify-center bg-white border border-(--border-gray) rounded-full text-(--text-secondary) shadow-md hover:bg-(--primary-background) hover:text-white hover:border-transparent hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              ref={setNextEl3}
              className="absolute right-[-16px] lg:right-[-24px] top-[45%] -translate-y-1/2 z-10 w-11 h-11 hidden sm:flex items-center justify-center bg-white border border-(--border-gray) rounded-full text-(--text-secondary) shadow-md hover:bg-(--primary-background) hover:text-white hover:border-transparent hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RealPEBProjects.map((industry, index) => (
              <IndustryCard
                key={index}
                industry={industry}
                isActive={index === 0}
              />
            ))}
          </div>
        )}
      </div>

      {/* Reliable PEB Structure Company in Ahmedabad */}
      <div className="mb-16">
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold font-play text-(--text-secondary)">
            Reliable PEB Structure Company in Ahmedabad
          </h2>
          <p className="max-w-7xl font-opensans mx-auto text-(--text-secondary) text-lg">
            Modern industrial construction demands more than steel fabrication.
            It requires proper planning, execution coordination, and
            infrastructure that supports long-term operational growth. As one of
            the growing PEB companies in Ahmedabad, Ridhish Factory Infracon
            combines engineering, steel fabrication, and industrial execution
            under one responsibility model. This helps reduce delays,
            coordination gaps, and project inefficiencies.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-12 md:gap-x-6 gap-y-10 mt-16 max-w-7xl mx-auto px-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative flex flex-col items-center gap-4 group w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)] xl:w-[calc(25%-18px)] 2xl:w-[calc(20%-20px)]"
            >
              {/* Thin horizontal arrow pointing right (only between circles on desktop) */}
              {index < 4 && (
                <div
                  className={`absolute top-[72px] left-[calc(50%+80px)] w-[calc(100%-160px)] hidden items-center z-0
                    ${index === 0 ? "md:flex" : ""}
                    ${index === 1 ? "lg:flex" : ""}
                    ${index === 2 ? "md:flex lg:hidden xl:flex" : ""}
                    ${index === 3 ? "lg:flex xl:hidden 2xl:flex" : ""}
                  `}
                >
                  <div className="w-full h-[1px] bg-gray-300 relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 rotate-45 w-[6px] h-[6px] border-t border-r border-gray-300" />
                  </div>
                </div>
              )}

              {/* Step Circle with Shadow */}
              <div className="relative w-36 h-36 rounded-full bg-white flex items-center justify-center border border-black/10 z-10 transition-transform duration-300 hover:scale-105">
                {/* Step Badge */}
                <span className="absolute -top-1 -right-3 bg-[var(--text-brand)] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md z-10 font-play">
                  {step.step}
                </span>
                {/* Icon */}
                <div className="text-[var(--text-brand)] transition-transform duration-300 group-hover:rotate-6">
                  {step.icon}
                </div>
              </div>

              {/* Text Title */}
              <h4 className="text-xl text-center font-bold font-play text-(--text-secondary)">
                {step.title}
              </h4>

              {/* Text Description */}
              <p className="text-sm text-center sm:text-base font-opensans text-(--text-muted) leading-relaxed whitespace-pre-line prose max-w-none">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* PEB Building Solutions for Industrial Projects */}
      <div className="bg-(--bg-quinary) rounded-3xl p-8 lg:p-12 mb-16">
        <h2 className="text-center text-3xl font-bold mb-10 font-play">
          PEB Building Solutions for Industrial Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PEBBuildingSolutions.map((industry, index) => (
            <div
              key={index}
              className="relative bg-(--bg-primary) rounded-xl p-6 shadow-sm hover:shadow-[0px_0px_5.9px_-1px_#B5272C] transition-all duration-300 group overflow-hidden isolate before:absolute before:inset-0 before:bg-[#ba2028] before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out before:z-[-1] hover:before:scale-x-100"
            >
              <div className="mb-4 bg-(--bg-brand-soft) p-3 rounded-lg w-fit group-hover:bg-white transition-colors duration-300">
                {React.cloneElement(industry.icon as React.ReactElement<any>, {
                  className:
                    "w-8 h-8 text-(--primary-background) group-hover:text-[#ba2028] transition-colors duration-300",
                })}
              </div>
              <h3 className="font-bold text-lg mb-3 font-play text-(--text-secondary) group-hover:text-white transition-colors duration-300">
                {industry.title}
              </h3>
              <p className="text-sm text-(--text-muted) leading-relaxed group-hover:text-white transition-colors duration-300">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* WHY INDUSTRIES PREFER PEB ? */}
      <div className="text-center mb-16 space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold font-play text-(--text-secondary)">
          Why Industries Are Choosing PEB Structures?
        </h2>
        {/* <p className="max-w-7xl font-opensans mx-auto text-(--text-secondary) text-lg">
          Modern industrial construction demands more than steel fabrication. It
          requires proper planning, execution coordination, and infrastructure
          that supports long-term operational growth. As one of the growing PEB
          companies in Ahmedabad, Ridhish Factory Infracon combines engineering,
          steel fabrication, and industrial execution under one responsibility
          model. This helps reduce delays, coordination gaps, and project
          inefficiencies.
        </p> */}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-20 px-2 sm:px-4">
        {/* Left Side: Image container */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg border border-black/5">
          <Image
            src="/landing-page/a-Staircases-Platforms.png"
            alt="Steel Staircases & Platforms"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* Right Side: Text & Bullet Points */}
        <div className="space-y-6">
          <div className="space-y-4">
            {/* <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-play text-(--text-secondary)">
              Why Industries Are Choosing PEB Structures?
            </h2> */}
            <p className="text-sm sm:text-base font-opensans text-(--text-muted) leading-relaxed">
              Industrial businesses today need faster project completion,
              scalable infrastructure, and better construction efficiency.
              Traditional RCC structures often increase timelines and reduce
              flexibility for future expansion. This is why industries across
              Gujarat are rapidly shifting toward pre-engineered steel buildings
              and advanced PEB construction systems.
            </p>
          </div>

          {/* Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
            {[
              "faster execution",
              "optimized steel usage",
              "large column-free spans",
              "easier future expansion",
              "factory-controlled fabrication quality",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 group">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-(--primary-background) rounded flex items-center justify-center shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-check w-3 h-3 sm:w-3.5 sm:h-3.5 text-(--text-white)"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                </div>
                <span className="font-play font-bold text-base text-(--text-secondary) group-hover:text-[var(--text-brand)] transition-colors duration-300">
                  {item}
                </span>
              </div>
            ))}
          </div>
          <div className="sm:max-w-2xl mx-auto flex items-center mt-6 sm:mt-6 ">
            <Link
              href="/contact-us"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-(--primary-background) text-white font-opensans font-semibold rounded-md hover:bg-(--text-brand) transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* WHY RIDHISH FACTORY INFRACON - Why Businesses Choose Ridhish Factory Infracon? */}
      <div className="mb-20">
        <div className="text-center mb-12 space-y-4 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl font-bold font-play text-(--text-secondary)">
            Why Businesses Choose Ridhish Factory Infracon?
          </h2>
          <p className="max-w-7xl font-opensans mx-auto text-(--text-secondary) text-lg">
            Industrial projects involve real execution pressure, tight
            timelines, operational planning, and future scalability
            requirements. Our approach focuses not only on structural delivery
            but also on how the building performs operationally after
            completion.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-16 mx-auto max-w-7xl">
          {WhyBusinessesChooses.map((service, index) => (
            <div
              key={index}
              className="relative bg-(--bg-primary) border border-(--bg-brand-soft) shadow-sm rounded-lg p-4 flex items-center gap-3 transition-all duration-300 group overflow-hidden isolate before:absolute before:inset-0 before:bg-[var(--text-brand)] before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out before:z-[-1] hover:before:scale-x-100 hover:shadow-[0px_0px_5.9px_-1px_var(--text-brand)] w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)]"
            >
              <div className="bg-(--primary-background) p-2 rounded shrink-0 group-hover:bg-white transition-colors duration-300">
                {React.cloneElement(service.icon as React.ReactElement<any>, {
                  className:
                    "w-6 h-6 text-white group-hover:text-[var(--text-barad)] transition-colors duration-300",
                })}
              </div>
              <div className="text-sm font-bold leading-tight text-(--text-secondary) group-hover:text-white transition-colors duration-300">
                <div className="block">{service.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WHY RIDHISH FACTORY INFRACON - Why Businesses Choose Ridhish Factory Infracon? */}
      <div className="mb-16">
        <div className="text-center mb-12 space-y-4 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl font-bold font-play text-(--text-secondary)">
            PEB Manufacturers in Ahmedabad Supporting Industrial Growth
          </h2>
          <p className="max-w-7xl font-opensans mx-auto text-(--text-secondary) text-lg">
            Ahmedabad and Gujarat continue to see strong industrial expansion
            across manufacturing, warehousing, logistics, engineering, and
            processing industries.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-16 mx-auto max-w-7xl">
          {[
            {
              title: "PEB structures",
            },
            {
              title: "industrial warehouse buildings",
            },
            {
              title: "factory sheds",
            },
            {
              title: "steel fabrication systems",
            },
            {
              title: "turnkey industrial construction",
            },
          ].map((item, index) => {
            return (
              <span
                key={index}
                className="group flex items-start gap-3 bg-(--bg-quinary) p-4 rounded-md border border-gray-100 hover:shadow-sm cursor-pointer hover:bg-(--primary-background) transition-all w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)]"
              >
                <Image
                  src="/Service/service-true-icon.png"
                  alt="Check"
                  width={20}
                  height={20}
                  className="w-5 h-5 md:w-6 md:h-6 group-hover:filter group-hover:invert transition-all"
                />
                <span className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed whitespace-pre-line group-hover:text-(--text-white) transition-all">
                  {item.title}
                </span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Bottom Split Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 md:gap-8">
        {/* Visual Proof */}
        <div className="col-span-2 border border-(--border-gray) rounded-2xl p-6 md:p-8">
          <h3 className="text-2xl font-bold mb-6 font-play">
            Visual Proof of Execution
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Carousel 1 */}
            <div className="space-y-2">
              <div className="aspect-4/3 relative rounded-lg overflow-hidden bg-(--bg-base) group">
                <Swiper
                  modules={[Autoplay, Pagination, Navigation]}
                  spaceBetween={10}
                  slidesPerView={1}
                  navigation={{
                    prevEl: prevEl1,
                    nextEl: nextEl1,
                  }}
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 3000, disableOnInteraction: false }}
                  className="w-full h-full"
                  style={
                    {
                      "--swiper-pagination-color": "#ba2028",
                    } as React.CSSProperties
                  }
                >
                  {realProjectImages.map((image, idx) => (
                    <SwiperSlide key={idx}>
                      <div className="relative w-full h-full">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                {/* Custom Arrows for Carousel 1 */}
                <button
                  ref={setPrevEl1}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  ref={setNextEl1}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
              <p className="text-center text-sm font-medium">
                Real project photos
              </p>
            </div>

            {/* Carousel 2 */}
            <div className="space-y-2">
              <div className="aspect-4/3 relative rounded-lg overflow-hidden bg-(--bg-base) group">
                <Swiper
                  modules={[Autoplay, Pagination, Navigation]}
                  spaceBetween={10}
                  slidesPerView={1}
                  navigation={{
                    prevEl: prevEl2,
                    nextEl: nextEl2,
                  }}
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 4000, disableOnInteraction: false }}
                  className="w-full h-full"
                  style={
                    {
                      "--swiper-pagination-color": "#ba2028",
                    } as React.CSSProperties
                  }
                >
                  {manufacturingUnitImages.map((image, idx) => (
                    <SwiperSlide key={idx}>
                      <div className="relative w-full h-full">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                {/* Custom Arrows for Carousel 2 */}
                <button
                  ref={setPrevEl2}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  ref={setNextEl2}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
              <p className="text-center text-sm font-medium">
                Manufacturing unit images
              </p>
            </div>
          </div>
        </div>

        {/* Contact Us */}
        <div
          className="bg-(--bg-primary) border border-(--border-gray) rounded-2xl p-8 flex flex-col justify-center items-center text-center h-full min-h-[400px]"
          style={{
            boxShadow: "0px 2px 19.4px 0px #707070 inset",
          }}
        >
          <h3 className="text-3xl font-bold mb-8 font-play text-(--text-secondary)">
            Contact Us
          </h3>

          <div className="mb-8 space-y-2">
            <Link
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                contactData?.address ||
                  "A-28-29, Swastik Ind Park, Kuha Daskroi Ahmedabad, Gujarat - 382433",
              )}`}
              target="_blank"
              suppressHydrationWarning
              rel="noopener noreferrer"
            >
              <h4 className="text-xl font-bold font-play text-(--text-secondary)">
                RF Infracon Pvt. Ltd.
              </h4>
              <p className="text-(--text-muted) hover:text-(--text-brand) max-w-xs mx-auto leading-relaxed">
                {contactData?.address ||
                  "A-28-29, Swastik Ind Park, Kuha Daskroi Ahmedabad, Gujarat - 382433"}
              </p>
            </Link>
          </div>

          <div className="mb-8 space-y-2">
            <Link
              suppressHydrationWarning
              href={`tel:${contactData?.phoneNumber || "+91 88662 01010"}`}
            >
              <h4 className="text-xl font-bold font-play text-(--text-secondary)">
                Call Us
              </h4>
              <p className="text-(--text-muted) hover:text-(--text-brand) duration-300 font-medium">
                {formatPhoneNumber(
                  contactData?.phoneNumber || "+91 88662 01010",
                )}
              </p>
            </Link>
          </div>

          <div className="space-y-2">
            <h4 className="text-xl font-bold font-play text-(--text-secondary)">
              Email
            </h4>
            <Link
              href={`mailto:${contactData?.email || "info@rfinfra.com"}`}
              onClick={(e) => handleEmailClick(e, contactData?.email || "info@rfinfra.com")}
              suppressHydrationWarning
              className="text-(--text-muted) hover:text-(--text-brand) duration-300 font-opensans text-md leading-relaxed "
            >
              {contactData?.email || "info@rfinfra.com"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesAndIndustries;
