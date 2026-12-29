"use client";

import React, { useEffect, useState } from "react";
import {
  Building2,
  Factory,
  Compass,
  ShieldCheck,
  TrendingUp,
  MapPin,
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
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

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

  const [selectedWhyChoose, setSelectedWhyChoose] = useState<{
    icon: React.ReactNode;
    title: string;
    description: string;
  } | null>(null);

  const [selectedManufacturingCard, setSelectedManufacturingCard] = useState<{
    title: string;
    paragraphs: string[];
    points: string[];
    bottomParagraph?: string;
    buttonText: string;
    buttonLink: string;
  } | null>(null);

  useEffect(() => {
    dispatch(fetchContactInfo());
  }, [dispatch]);

  const realProjectImages = [
    { src: "/landing-page/v-image1.jpeg", alt: "Real project - Image 1" },
    { src: "/landing-page/v-image2.jpeg", alt: "Real project - Image 2" },
    { src: "/landing-page/v-image3.jpeg", alt: "Real project - Image 3" },
    { src: "/landing-page/v-image4.jpeg", alt: "Real project - Image 4" },
    { src: "/landing-page/v-image5.jpeg", alt: "Real project - Image 5" },
    { src: "/landing-page/v-image6.jpeg", alt: "Real project - Image 6" },
  ];

  const manufacturingUnitImages = [
    { src: "/landing-page/v-image7.jpeg", alt: "Manufacturing unit - Image 7" },
    { src: "/landing-page/v-image8.jpeg", alt: "Manufacturing unit - Image 8" },
    { src: "/landing-page/v-image9.JPG", alt: "Manufacturing unit - Image 9" },
    { src: "/landing-page/v-image10.JPG", alt: "Manufacturing unit - Image 10" },
    { src: "/landing-page/v-image11.JPG", alt: "Manufacturing unit - Image 11" },
    { src: "/landing-page/v-image-16.JPG", alt: "Manufacturing unit - Image 12" },
  ];

  const WhyBusinessesChooses = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-(--text-white)" />,
      title: "One Coordinated Responsibility",
      description:
        "Design planning, fabrication, quality checks, dispatch and on-site erection are managed through one coordinated project process.",
    },
    {
      icon: <Compass className="w-6 h-6 text-(--text-white)" />,
      title: "Operational Planning Approach",
      description:
        "The structure is planned around machinery, production flow, material movement, crane operation, ventilation and maintenance requirements.",
    },
    {
      icon: <Factory className="w-6 h-6 text-(--text-white)" />,
      title: "In-House Fabrication Capability",
      description:
        "Structural components are fabricated through our Gujarat manufacturing facility according to project specifications.",
    },
    {
      icon: <Building2 className="w-6 h-6 text-(--text-white)" />,
      title: "Industrial Project Understanding",
      description:
        "Our team works with requirements for factories, warehouses, engineering units, fabrication facilities and industrial expansions.",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-(--text-white)" />,
      title: "Future-Expansion Planning",
      description:
        "Where required, PEB structures can be planned for additional bays, side extensions, mezzanines or increased operational capacity.",
    },
    {
      icon: <MapPin className="w-6 h-6 text-(--text-white)" />,
      title: "Gujarat Execution Coverage",
      description:
        "We support industrial PEB requirements across Ahmedabad and major industrial locations throughout Gujarat.",
    },
  ];

  const manufacturingCapabilityData = [
    {
      title: "PEB Manufacturing and Structural Steel Fabrication Capability",
      paragraphs: [
        "Businesses searching for PEB manufacturers want to know where structural components are produced, how fabrication quality is checked and whether the supplier can coordinate manufacturing with site execution.",
        "RF Infracon supports PEB fabrication through its Gujarat manufacturing facility. Structural components are prepared according to approved drawings, connection details, dimensional requirements and erection sequences.",
      ],
      points: [
        "Structural steel cutting and preparation",
        "Drilling and connection preparation",
        "Welding and structural assembly",
        "Primary-frame fabrication",
        "Secondary-member preparation",
        "Mezzanine and platform fabrication",
        "Dimensional inspection",
        "Weld and connection checks",
        "Surface-protection preparation",
        "Component identification",
        "Dispatch coordination",
      ],
      buttonText: "Schedule a Manufacturing Facility Visit",
      buttonLink: "/projects",
    },
    {
      title: "PEB Structure Manufacturers in Ahmedabad for Industrial Projects",
      paragraphs: [
        "Businesses comparing PEB structure manufacturers in Ahmedabad generally need more than the lowest fabrication rate. They need a company that can understand the site, coordinate structural planning, fabricate accurately and manage project execution.",
        "RF Infracon supports Ahmedabad-based businesses with:",
      ],
      points: [
        "Project-site review",
        "Structural planning",
        "PEB fabrication",
        "Civil coordination",
        "Roofing and cladding",
        "On-site erection",
        "Future expansion planning",
      ],
      bottomParagraph:
        "Our Ahmedabad office and Gujarat manufacturing capability help us coordinate projects across Sanand, Changodar, Vatva, Naroda, Odhav, Bavla and surrounding industrial zones.",
      buttonText: "Discuss a PEB Shed Project",
      buttonLink: "/contact-us",
    },
    {
      title:
        "PEB Structure Manufacturer in Gujarat for Factory and Warehouse Projects",
      paragraphs: [
        "RF Infracon is a PEB structure manufacturer in Gujarat supporting industrial projects across manufacturing, engineering, warehousing, logistics, fabrication, pharma, food processing and other industrial sectors.",
      ],
      points: [
        "Requirement assessment",
        "Operational-layout understanding",
        "Structural planning",
        "Steel fabrication",
        "Quality checks",
        "Dispatch coordination",
        "Site erection",
        "Roofing and cladding",
        "Completion support",
      ],
      bottomParagraph:
        "As a PEB structure company in Gujarat, we focus on project-specific solutions instead of offering one standard building configuration for every industrial requirement.",
      buttonText: "Start Your Gujarat PEB Project",
      buttonLink: "/service-location/gujarat/factory-setup-company",
    },
  ];

  return (
    <section className="w-full max-w-screen-2xl mx-auto px-4 md:px-12 py-12 font-sans text-(--text-secondary)">
      {/* WHY INDUSTRIES PREFER PEB ? */}
      <div className="text-center mb-16 space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold font-play text-(--text-secondary)">
          Why Industries Are Choosing PEB Structures?
        </h2>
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
            <p className="text-sm sm:text-base font-opensans text-(--text-muted) leading-relaxed">
              Industrial businesses require faster execution, large usable
              spaces and infrastructure that can adapt to future growth.
              Pre-engineered steel buildings are widely used for factories,
              warehouses and industrial sheds because structural components are
              designed and fabricated before site assembly.
            </p>
          </div>

          {/* Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
            {[
              "Faster structural execution",
              "Large usable clear spans",
              "Factory-controlled fabrication",
              "Efficient steel planning",
              "Easier future expansion",
              "Flexible roofing and cladding options",
              "Integration with cranes and mezzanines",
              "Suitability for industrial operations",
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
          <div className="sm:max-w-2xl mx-auto">
            The final performance of a PEB building depends on proper structural
            design, fabrication quality, site conditions and erection not only
            on choosing steel instead of conventional RCC construction.
          </div>
        </div>
      </div>

      {/* MANUFACTURING CAPABILITY */}
      <div className="mb-20">
        <div className="text-center mb-12 space-y-4 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl font-bold font-play text-(--text-secondary) tracking-wide">
            MANUFACTURING CAPABILITY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {manufacturingCapabilityData.map((card, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedManufacturingCard(card)}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/90 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <h3 className="font-play font-bold text-xl sm:text-2xl text-gray-900 leading-snug mb-4 group-hover:text-(--text-brand) transition-colors">
                  {card.title}
                </h3>

                <div className="space-y-3 mb-6">
                  {card.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="font-opensans text-sm text-gray-600 leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <Button
                  variant="primary"
                  size="small"
                  text={card.buttonText}
                  endIcon={<FiArrowRight size={16} />}
                  text_font_size="!text-xs"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedManufacturingCard(card);
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Manufacturing Capability Detail Modal */}
        <Modal
          isOpen={!!selectedManufacturingCard}
          onClose={() => setSelectedManufacturingCard(null)}
          className="p-6 sm:p-8 max-w-3xl rounded-3xl"
        >
          {selectedManufacturingCard && (
            <div className="flex flex-col gap-6 p-2">
              <h3 className="font-play font-bold text-2xl sm:text-3xl text-gray-900 leading-snug">
                {selectedManufacturingCard.title}
              </h3>

              <div className="space-y-3">
                {selectedManufacturingCard.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="font-opensans text-sm sm:text-base text-gray-600 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-2">
                {selectedManufacturingCard.points.map((point, ptIdx) => (
                  <li
                    key={ptIdx}
                    className="flex items-start gap-2.5 font-opensans text-sm font-medium text-gray-800"
                  >
                    <FiCheckCircle
                      className="text-(--text-brand) shrink-0 mt-0.5"
                      size={18}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {selectedManufacturingCard.bottomParagraph && (
                <p className="font-opensans text-sm sm:text-base text-gray-700 leading-relaxed italic border-t border-gray-100 pt-3">
                  {selectedManufacturingCard.bottomParagraph}
                </p>
              )}

              <div className="pt-4 border-t border-gray-100 flex justify-end">
                <Link href={selectedManufacturingCard.buttonLink}>
                  <Button
                    variant="primary"
                    size="small"
                    text={selectedManufacturingCard.buttonText}
                    endIcon={<FiArrowRight size={16} />}
                  />
                </Link>
              </div>
            </div>
          )}
        </Modal>
      </div>

      {/* WHY RIDHISH FACTORY INFRACON - Why Businesses Choose Ridhish Factory Infracon? */}
      <div className="mb-20">
        <div className="text-center mb-12 space-y-4 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl font-bold font-play text-(--text-secondary)">
            Why Businesses Choose Ridhish Factory Infracon?
          </h2>
          <p className="max-w-7xl font-opensans mx-auto text-(--text-secondary) text-lg">
            Industrial projects involve structural coordination, practical site
            challenges, operational requirements and long-term business
            considerations. Our approach focuses on how the building will
            function after completion not only on supplying fabricated steel.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-16 mx-auto max-w-7xl">
          {WhyBusinessesChooses.map((service, index) => (
            <div
              key={index}
              onClick={() => setSelectedWhyChoose(service)}
              className="relative bg-(--bg-primary) border border-(--bg-brand-soft) shadow-sm rounded-lg p-4 flex items-center gap-3 transition-all duration-300 group overflow-hidden isolate before:absolute before:inset-0 before:bg-[var(--text-brand)] before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out before:z-[-1] hover:before:scale-x-100 hover:shadow-[0px_0px_5.9px_-1px_var(--text-brand)] w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)] cursor-pointer"
            >
              <div className="bg-(--primary-background) p-2 rounded shrink-0 group-hover:bg-white transition-colors duration-300">
                {React.cloneElement(service.icon as React.ReactElement<any>, {
                  className:
                    "w-6 h-6 text-white group-hover:text-[var(--text-brand)] transition-colors duration-300",
                })}
              </div>
              <div className="text-sm font-bold leading-tight text-(--text-secondary) group-hover:text-white transition-colors duration-300">
                <div className="block">{service.title}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Detail Modal */}
        <Modal
          isOpen={!!selectedWhyChoose}
          onClose={() => setSelectedWhyChoose(null)}
          className="p-6 sm:p-8 max-w-2xl rounded-3xl"
        >
          {selectedWhyChoose && (
            <div className="flex flex-col gap-5 p-2">
              <div className="flex items-center gap-4">
                <div className="bg-[#FDF2F2] p-3 rounded-2xl shrink-0">
                  {React.cloneElement(
                    selectedWhyChoose.icon as React.ReactElement<any>,
                    { className: "w-7 h-7 text-(--primary-background)" },
                  )}
                </div>
                <h3 className="font-play font-bold text-2xl sm:text-3xl text-gray-900 leading-snug">
                  {selectedWhyChoose.title}
                </h3>
              </div>
              <p className="font-opensans text-sm sm:text-base text-gray-600 leading-relaxed">
                {selectedWhyChoose.description}
              </p>
            </div>
          )}
        </Modal>
      </div>

      {/* Serving Ahmedabad and Gujarat Industrial Corridors */}
      <div className="mb-16">
        <div className="text-center mb-8 space-y-4 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl font-bold font-play text-(--text-secondary)">
            Serving Ahmedabad and Gujarat Industrial Corridors
          </h2>
          <p className="max-w-7xl font-opensans mx-auto text-(--text-secondary) text-lg">
            RF Infracon supports PEB structure, factory shed, warehouse and
            industrial-building requirements across Ahmedabad and Gujarat.
          </p>
        </div>

        {/* <div className="text-center mb-8">
          <h3 className="text-xl md:text-2xl font-bold font-play text-(--text-secondary)">
            Ahmedabad and Nearby Industrial Areas
          </h3>
        </div> */}

        <div className="flex flex-wrap justify-center gap-6 mb-16 mx-auto max-w-7xl">
          {[
            { title: "Ahmedabad" },
            { title: "Sanand" },
            { title: "Changodar" },
            { title: "Vatva GIDC" },
            { title: "Naroda GIDC" },
            { title: "Odhav GIDC" },
            { title: "Kathwada GIDC" },
            { title: "Aslali" },
            { title: "Bavla" },
            { title: "Dholka" },
            { title: "Kuha" },
          ].map((item, index) => {
            return (
              <span
                key={index}
                className="group flex items-start gap-3 bg-(--bg-quinary) p-4 rounded-md border border-gray-100 hover:shadow-sm hover:bg-(--primary-background) transition-all w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)]"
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
                          unoptimized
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
                          unoptimized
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
              onClick={(e) =>
                handleEmailClick(e, contactData?.email || "info@rfinfra.com")
              }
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
