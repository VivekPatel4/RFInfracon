"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, Warehouse, Factory, Hammer } from "lucide-react";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

interface BuildingSolutionItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  pointsHeader?: string;
  points?: string[];
  extraHeader?: string;
  extraPoints?: string[];
  buttonText: string;
  buttonLink: string;
}

const PEBBuildingSolutions: BuildingSolutionItem[] = [
  {
    icon: <Building2 className="w-8 h-8 text-(--primary-background)" />,
    title: "PEB Factory Buildings",
    description:
      "Custom pre-engineered factory buildings for manufacturing units, engineering plants, assembly facilities, fabrication businesses and industrial processing operations.",
    pointsHeader: "Factory-building planning can consider:",
    points: [
      "Machinery position",
      "Production workflow",
      "Material handling",
      "Crane provision",
      "Ventilation",
      "Utility access",
      "Mezzanine floors",
      "Future expansion",
    ],
    buttonText: "Plan a Factory PEB Building",
    buttonLink: "/services/pre-engineered-buildings",
  },
  {
    icon: <Warehouse className="w-8 h-8 text-(--primary-background)" />,
    title: "PEB Warehouses",
    description:
      "Large clear-span warehouse structures for industrial storage, logistics operations, inventory management and distribution facilities.",
    pointsHeader: "Warehouse planning can include:",
    points: [
      "Column-free storage space",
      "Racking layout",
      "Loading and unloading areas",
      "Vehicle movement",
      "Natural lighting",
      "Ventilation",
      "Roofing insulation",
      "Future storage expansion",
    ],
    buttonText: "Discuss a Warehouse Project",
    buttonLink: "/services/warehouse-construction",
  },
  {
    icon: <Factory className="w-8 h-8 text-(--primary-background)" />,
    title: "Industrial Shed Construction",
    description:
      "RF Infracon works as a PEB shed manufacturer for factory sheds, production sheds, storage sheds, engineering workshops, fabrication units and industrial expansion projects.",
    pointsHeader: "Our industrial shed solutions can be planned around:",
    points: [
      "Building width and height",
      "Machinery layout",
      "Crane requirements",
      "Production workflow",
      "Roofing and cladding",
      "Ventilation",
      "Skylights",
      "Mezzanine floors",
      "Future extensions",
    ],
    extraHeader: "Industrial Shed Types",
    extraPoints: [
      "Factory sheds",
      "Production sheds",
      "Storage sheds",
      "Engineering workshops",
      "Crane-supported sheds",
      "Expansion sheds",
      "RCC and steel hybrid structures",
      "Heavy-duty industrial structures",
    ],
    buttonText: "Get Industrial Shed Guidance",
    buttonLink: "/services/industrial-shed-construction",
  },
  {
    icon: <Hammer className="w-8 h-8 text-(--primary-background)" />,
    title: "Turnkey PEB Projects",
    description:
      "Coordinated project execution from the initial requirement review to structural completion.",
    pointsHeader: "Depending on the agreed project scope, services may include:",
    points: [
      "Requirement assessment",
      "PEB design coordination",
      "Structural steel fabrication",
      "Civil foundation coordination",
      "Structural erection",
      "Roofing and cladding",
      "Mezzanine and platform work",
      "Final inspection",
      "Handover support",
    ],
    buttonText: "Discuss Turnkey PEB Execution",
    buttonLink: "/services/turnkey-epc-projects",
  },
];

const PebBuildingSolutionsCards: React.FC = () => {
  const [selectedSolution, setSelectedSolution] = useState<BuildingSolutionItem | null>(null);

  return (
    <section className="w-full px-4 md:px-8 my-8">
      <div className="max-w-7xl mx-auto bg-(--bg-quinary) rounded-3xl p-8 lg:p-12">
        <h2 className="text-center text-3xl font-bold mb-10 font-play">
          PEB Building Solutions for Industrial Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PEBBuildingSolutions.map((industry, index) => (
            <div
              key={index}
              onClick={() => setSelectedSolution(industry)}
              className="relative bg-(--bg-primary) rounded-xl p-6 shadow-sm hover:shadow-[0px_0px_5.9px_-1px_#B5272C] transition-all duration-300 group overflow-hidden isolate before:absolute before:inset-0 before:bg-[#ba2028] before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out before:z-[-1] hover:before:scale-x-100 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="mb-4 bg-(--bg-brand-soft) p-3 rounded-lg w-fit group-hover:bg-white transition-colors duration-300">
                  {React.cloneElement(
                    industry.icon as React.ReactElement<any>,
                    {
                      className:
                        "w-8 h-8 text-(--primary-background) group-hover:text-[#ba2028] transition-colors duration-300",
                    },
                  )}
                </div>
                <h3 className="font-bold text-lg mb-3 font-play text-(--text-secondary) group-hover:text-white transition-colors duration-300">
                  {industry.title}
                </h3>
                <p className="text-sm text-(--text-muted) leading-relaxed group-hover:text-white transition-colors duration-300">
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Solution Detail Modal */}
      <Modal
        isOpen={!!selectedSolution}
        onClose={() => setSelectedSolution(null)}
        className="p-6 sm:p-8 max-w-3xl"
      >
        {selectedSolution && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-(--bg-brand-soft) p-3 rounded-xl shrink-0">
                {React.cloneElement(
                  selectedSolution.icon as React.ReactElement<any>,
                  { className: "w-8 h-8 text-(--primary-background)" },
                )}
              </div>
              <h2 className="font-play font-bold text-2xl sm:text-3xl text-gray-900 leading-snug">
                {selectedSolution.title}
              </h2>
            </div>

            <p className="font-opensans text-sm sm:text-base text-gray-600 leading-relaxed">
              {selectedSolution.description}
            </p>

            {selectedSolution.pointsHeader && (
              <div className="space-y-3">
                <h4 className="font-play font-bold text-base sm:text-lg text-gray-800">
                  {selectedSolution.pointsHeader}
                </h4>
                {selectedSolution.points && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedSolution.points.map((pt, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 font-opensans text-sm font-medium text-gray-800"
                      >
                        <FiCheckCircle
                          className="text-(--text-brand) shrink-0 mt-0.5"
                          size={18}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {selectedSolution.extraHeader && (
              <div className="space-y-3 pt-2 border-t border-gray-100">
                <h4 className="font-play font-bold text-base sm:text-lg text-gray-800">
                  {selectedSolution.extraHeader}
                </h4>
                {selectedSolution.extraPoints && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedSolution.extraPoints.map((ept, epIdx) => (
                      <li
                        key={epIdx}
                        className="flex items-start gap-2.5 font-opensans text-sm font-medium text-gray-800"
                      >
                        <FiCheckCircle
                          className="text-(--text-brand) shrink-0 mt-0.5"
                          size={18}
                        />
                        <span>{ept}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <Link href={selectedSolution.buttonLink} onClick={() => window.scrollTo({ top: 0 })}>
                <Button
                  variant="primary"
                  size="small"
                  text={selectedSolution.buttonText}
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

export default PebBuildingSolutionsCards;
