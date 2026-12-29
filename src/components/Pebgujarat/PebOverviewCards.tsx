"use client";

import React from "react";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

interface OverviewCardProps {
  title: string;
  paragraphs: string[];
  points: string[];
  buttonText: string;
  buttonLink: string;
}

const overviewData: OverviewCardProps[] = [
  {
    title: "A PEB Structure Company Focused on Industrial Performance",
    paragraphs: [
      "Modern industrial construction requires more than steel fabrication. The completed building must support production flow, machinery placement, material movement, ventilation, workforce safety, maintenance access and future business expansion.",
      "Ridhish Factory Infracon is a PEB structure company providing coordinated industrial building solutions across Ahmedabad and Gujarat.",
      "As a PEB structure company in Gujarat, we combine structural planning, steel fabrication and site execution through one coordinated project approach. This helps reduce communication gaps between designers, fabricators, civil teams and erection contractors.",
    ],
    points: [
      "Production workflow",
      "Machinery layout",
      "Material movement",
      "EOT crane requirements",
      "Mezzanine requirements",
      "Ventilation and natural lighting",
      "Utility access",
      "Maintenance areas",
      "Future expansion bays",
      "Industrial durability",
    ],
    buttonText: "Discuss Your Industrial Building Requirement",
    buttonLink: "/about-us",
  },
  {
    title: "Real PEB Projects Executed Across Gujarat",
    paragraphs: [
      "Industrial buyers need more than architectural renders. They need evidence of actual fabrication, structural erection, roofing, cladding and completed industrial buildings.",
      "Explore project work completed for factories, warehouses, manufacturing units and industrial sheds across Ahmedabad and Gujarat.",
    ],
    points: [
      "Completed PEB factories",
      "Warehouse structures",
      "Industrial shed erection",
      "Structural steel fabrication",
      "Crane-assisted erection",
      "Roofing and cladding installation",
      "Manufacturing-unit structures",
      "Structural components prepared for dispatch",
    ],
    buttonText: "Discuss a Similar PEB Project",
    buttonLink: "/services/pre-engineered-buildings",
  },
  {
    title: "Trusted by Industrial Businesses Across Gujarat",
    paragraphs: [
      "RF Infracon supports manufacturers, warehouse operators, engineering companies, logistics businesses and industrial developers with project-specific PEB structures and coordinated industrial construction.",
      "Businesses comparing PEB manufacturers need clear evidence of completed work, fabrication capability and reliable execution. This section should therefore include only genuine and verifiable trust assets.",
    ],
    points: [
      "Client logos",
      "Completed-project client names",
      "Approved vendor registrations",
      "Industrial associations",
      "Engineering partners",
      "Manufacturing partners",
      "Written client testimonials",
      "Relevant project references",
    ],
    buttonText: "View Client Project Experience",
    buttonLink: "/projects",
  },
];

const PebOverviewCards: React.FC = () => {
  const [selectedCard, setSelectedCard] =
    React.useState<OverviewCardProps | null>(null);

  return (
    <section className="w-full px-4 md:px-8 my-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {overviewData.map((card, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedCard(card)}
            className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/90 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div>
              {/* Card Title */}
              <h2 className="font-play font-bold text-xl sm:text-2xl text-gray-900 leading-snug mb-4 group-hover:text-(--text-brand) transition-colors">
                {card.title}
              </h2>

              {/* Paragraphs - Clamped to max 6 lines */}
              <div className="space-y-3 mb-6 line-clamp-5">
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

            {/* CTA Button */}
            <div>
              <Button
                variant="primary"
                size="small"
                text={card.buttonText}
                endIcon={<FiArrowRight size={16} />}
                text_font_size="!text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCard(card);
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Full Details Modal */}
      <Modal
        isOpen={!!selectedCard}
        onClose={() => setSelectedCard(null)}
        className="p-6 sm:p-8 max-w-3xl"
      >
        {selectedCard && (
          <div className="flex flex-col gap-6">
            <h2 className="font-play font-bold text-2xl sm:text-3xl text-gray-900 leading-snug">
              {selectedCard.title}
            </h2>

            <div className="space-y-3">
              {selectedCard.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="font-opensans text-sm sm:text-base text-gray-600 leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>

            <ul className="space-y-2.5 my-2">
              {selectedCard.points.map((point, ptIdx) => (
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

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <Link href={selectedCard.buttonLink}>
                <Button
                  variant="primary"
                  size="small"
                  text={selectedCard.buttonText}
                  endIcon={<FiArrowRight size={16} />}
                />
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default PebOverviewCards;
