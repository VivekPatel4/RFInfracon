"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

interface ManufacturingCardProps {
  sectionLabel?: string;
  title: string;
  paragraphs: string[];
  pointsTitle?: string;
  points: string[];
  footerNote?: string;
  buttonText: string;
  buttonLink?: string;
}

const cardsData: ManufacturingCardProps[] = [
  {
    title: "PEB Manufacturing and Structural Steel Fabrication Capability",
    paragraphs: [
      "Businesses searching for PEB manufacturers want to know where structural components are produced, how fabrication quality is checked and whether the supplier can coordinate manufacturing with site execution.",
      "RF Infracon supports PEB fabrication through its Gujarat manufacturing facility. Structural components are prepared according to approved drawings, connection details, dimensional requirements and erection sequences.",
    ],
    pointsTitle: "Fabrication Activities",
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
    buttonText: "Discuss Manufacturing Capability",
    buttonLink: "#quote-form-section",
  },
  {
    title: "PEB Structure Manufacturers in Ahmedabad for Industrial Projects",
    paragraphs: [
      "Businesses comparing PEB structure manufacturers in Ahmedabad generally need more than the lowest fabrication rate. They need a company that can understand the site, coordinate structural planning, fabricate accurately and manage project execution.",
    ],
    points: [
      "Initial requirement discussions",
      "Project-site review",
      "Structural planning",
      "PEB fabrication",
      "Civil coordination",
      "Roofing and cladding",
      "On-site erection",
      "Future expansion planning",
    ],
    buttonText: "Discuss a PEB Shed Project",
    buttonLink: "#quote-form-section",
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
    buttonText: "Start Your Gujarat PEB Project",
    buttonLink: "#quote-form-section",
  },
];

const PebManufacturingCapabilityCards: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState<ManufacturingCardProps | null>(
    null,
  );

  const handleButtonClick = (e: React.MouseEvent, link?: string) => {
    if (link === "#quote-form-section") {
      e.preventDefault();
      const element = document.getElementById("quote-form-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  return (
    <section className="w-full px-4 md:px-8 my-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-center font-play text-2xl sm:text-3xl lg:text-4xl font-bold text-(--text-secondary) mb-8 sm:mb-10 uppercase tracking-tight">
          MANUFACTURING CAPABILITY SECTION
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {cardsData.map((card, idx) => {
          const isFirstCard = idx === 0;
          const isSecondCard = idx === 1;
          const isLastCard = idx === cardsData.length - 1;
          return (
            <div
              key={idx}
              onClick={() => setSelectedCard(card)}
              className="relative overflow-hidden isolate bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/90 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              {isFirstCard && (
                <div className="absolute inset-0 -z-10 pointer-events-none p-4 flex items-center justify-center">
                  <Image
                    src="/landing-page/card-bg-2.png"
                    alt="Card Background"
                    fill
                    className="object-contain object-right-bottom opacity-6 select-none"
                  />
                </div>
              )}

              {isSecondCard && (
                <div className="absolute inset-0 -z-10 pointer-events-none p-4 flex items-center justify-center">
                  <Image
                    src="/landing-page/card-bg-1.png"
                    alt="Card Background"
                    fill
                    className="object-contain object-right-bottom opacity-10 select-none"
                  />
                </div>
              )}

              {isLastCard && (
                <div className="absolute inset-0 -z-10 pointer-events-none p-4 flex items-center justify-center">
                  <Image
                    src="/landing-page/gujrat-map.png"
                    alt="Gujarat Map Background"
                    fill
                    className="object-contain object-right-bottom opacity-30 select-none"
                  />
                </div>
              )}

              <div className="relative z-10">
                {/* Optional Section Label */}
                {card.sectionLabel && (
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-(--text-brand) bg-(--button-bg-primary)/10 px-2.5 py-1 rounded-md mb-3 font-opensans">
                    {card.sectionLabel}
                  </span>
                )}

                {/* Card Title */}
                <h3 className="font-play font-bold text-xl sm:text-2xl text-gray-900 leading-snug mb-4 group-hover:text-(--button-bg-primary) transition-colors">
                  {card.title}
                </h3>

                {/* Paragraphs preview */}
                <div className="mb-6 space-y-3">
                  {card.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="font-opensans text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-4"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div onClick={(e) => e.stopPropagation()} className="relative z-10 pt-2">
                <Link
                  href={card.buttonLink || "#quote-form-section"}
                  onClick={(e) => handleButtonClick(e, card.buttonLink)}
                >
                  <Button
                    variant="primary"
                    size="small"
                    text={card.buttonText}
                    endIcon={<FiArrowRight size={16} />}
                    text_font_size="!text-xs"
                  />
                </Link>
              </div>
            </div>
          );
        })}
        </div>
      </div>

      {/* Modal showing full Card Details */}
      <Modal
        isOpen={!!selectedCard}
        onClose={() => setSelectedCard(null)}
        className="bg-white p-6 sm:p-8 rounded-3xl max-w-2xl"
      >
        {selectedCard && (
          <div className="flex flex-col gap-6">
            {selectedCard.sectionLabel && (
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-(--text-brand) bg-(--button-bg-primary)/10 px-3 py-1 rounded-md w-fit font-opensans">
                {selectedCard.sectionLabel}
              </span>
            )}

            {/* Modal Title */}
            <h2 className="font-play font-bold text-2xl sm:text-3xl text-gray-900 leading-snug">
              {selectedCard.title}
            </h2>

            {/* Modal Paragraphs */}
            <div className="space-y-3 text-gray-700 font-opensans leading-relaxed text-sm sm:text-base">
              {selectedCard.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Modal Key Points List */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-(--text-brand) mb-3 font-opensans">
                {selectedCard.pointsTitle || "Key Project Inclusions & Activities"}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedCard.points.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 font-opensans text-xs sm:text-sm text-gray-800 font-medium"
                  >
                    <FiCheckCircle className="text-(--text-brand) shrink-0 text-base" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Note */}
            {selectedCard.footerNote && (
              <p className="font-opensans text-xs sm:text-sm text-gray-600 bg-gray-50 p-3.5 rounded-xl border border-gray-200/80 leading-relaxed">
                {selectedCard.footerNote}
              </p>
            )}

            {/* Modal Action Footer */}
            <div className="pt-4 border-t border-gray-200 flex justify-end">
              <Link
                href={selectedCard.buttonLink || "#quote-form-section"}
                onClick={(e) => {
                  setSelectedCard(null);
                  handleButtonClick(e, selectedCard.buttonLink);
                }}
              >
                <Button
                  variant="primary"
                  size="medium"
                  text={selectedCard.buttonText}
                  endIcon={<FiArrowRight size={18} />}
                />
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default PebManufacturingCapabilityCards;
