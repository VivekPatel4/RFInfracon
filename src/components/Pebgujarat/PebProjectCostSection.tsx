"use client";

import React from "react";
import {
  Calculator,
  Maximize2,
  Compass,
  Layers,
  Weight,
  Hammer,
  Building,
  ShieldCheck,
  Wind,
  Sun,
  FileCheck,
  MapPin,
  Truck,
  HardHat,
  TrendingUp,
  FileText,
} from "lucide-react";
import Button from "@/components/ui/Button";

const costFactors = [
  {
    title: "Total built-up area",
    icon: <Calculator className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Building length, width and height",
    icon: <Maximize2 className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Clear span",
    icon: <Compass className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Bay spacing",
    icon: <Layers className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Structural loads",
    icon: <Weight className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Crane requirements",
    icon: <Hammer className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Mezzanine requirements",
    icon: <Building className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Roofing and cladding specifications",
    icon: <ShieldCheck className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Insulation",
    icon: <Wind className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Ventilation systems",
    icon: <Wind className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Skylights and accessories",
    icon: <Sun className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Foundation requirements",
    icon: <FileCheck className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Project location",
    icon: <MapPin className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Site access",
    icon: <Truck className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Erection conditions",
    icon: <HardHat className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Steel-market conditions",
    icon: <TrendingUp className="w-5 h-5 text-(--primary-background)" />,
  },
  {
    title: "Agreed project scope",
    icon: <FileText className="w-5 h-5 text-(--primary-background)" />,
  },
];

const PebProjectCostSection: React.FC = () => {
  return (
    <section className="w-full max-w-screen-2xl mx-auto px-4 md:px-12 py-12 font-sans text-(--text-secondary)">
      <div className="bg-(--bg-quinary) rounded-3xl p-5 sm:p-8 lg:p-12 border border-gray-100 shadow-xs">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
   
          <h2 className="text-3xl md:text-4xl font-bold font-play text-(--text-secondary)">
            What Affects PEB Structure Cost?
          </h2>
          <p className="max-w-4xl mx-auto text-(--text-muted) font-opensans text-base md:text-lg leading-relaxed">
            There is no single PEB cost per square foot that applies to every factory, warehouse or industrial shed. The final cost depends on the building’s structural, operational and site requirements.
          </p>
        </div>

        {/* Factors Grid */}
        <div className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {costFactors.map((factor, index) => (
              <div
                key={index}
                className="group flex items-center gap-3.5 bg-white p-4 rounded-xl border border-gray-200/80 shadow-2xs hover:shadow-md hover:border-[#ba2028]/30 transition-all duration-300"
              >
                <div className="bg-(--bg-brand-soft) p-2.5 rounded-lg shrink-0 group-hover:bg-(--primary-background) transition-colors duration-300">
                  {React.cloneElement(factor.icon as React.ReactElement<any>, {
                    className:
                      "w-5 h-5 text-(--primary-background) group-hover:text-white transition-colors duration-300",
                  })}
                </div>
                <span className="font-opensans font-medium text-sm md:text-base text-(--text-secondary) group-hover:text-[#ba2028] transition-colors duration-300">
                  {factor.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PebProjectCostSection;
