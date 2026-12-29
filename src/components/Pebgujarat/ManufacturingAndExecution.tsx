"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import {
  ClipboardList,
  Wrench,
  Wind,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import Button from "@/components/ui/Button";

interface ProcessStep {
  step: string;
  title: string;
  icon: React.ReactNode;
}

const steps: ProcessStep[] = [
  {
    step: "Step 1",
    title: "operational workflow",
    icon: <ClipboardList className="w-8 h-8 md:w-10 md:h-10" />,
  },
  {
    step: "Step 2",
    title: "machinery support",
    icon: <Wrench className="w-8 h-8 md:w-10 md:h-10" />,
  },
  {
    step: "Step 3",
    title: "ventilation planning",
    icon: <Wind className="w-8 h-8 md:w-10 md:h-10" />,
  },
  {
    step: "Step 4",
    title: "future expansion",
    icon: <TrendingUp className="w-8 h-8 md:w-10 md:h-10" />,
  },
  {
    step: "Step 5",
    title: "industrial durability",
    icon: <ShieldCheck className="w-8 h-8 md:w-10 md:h-10" />,
  },
];

const capabilityPoints = [
  "Structural steel cutting & preparation",
  "Drilling, welding & structural assembly",
  "Primary frame & secondary members",
  "Mezzanine & platform fabrication",
  "Dimensional inspection & quality checks",
  "Surface protection & dispatch planning",
];

const ManufacturingAndExecution: React.FC = () => {
  const handleScrollToQuote = (e: React.MouseEvent) => {
    const element = document.getElementById("quote-form-section");
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section className="w-full px-4 md:px-8 my-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Card: In-House PEB Manufacturing Capability */}
        <div className="lg:col-span-5 bg-(--secondary-background) text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            {/* Title */}
            <h2 className="font-play font-bold text-xl sm:text-2xl text-white mb-6 leading-snug">
              In-House PEB Manufacturing Capability
            </h2>

            {/* Image & Points Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center mb-6">
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-sm border border-white/10 bg-white/5">
                <Image
                  src="/landing-page/Steel-Buildings-Designed.jpg"
                  alt="PEB Structural Steel Fabrication"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>

              {/* Bullet Points */}
              <ul className="space-y-2.5">
                {capabilityPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs font-opensans text-gray-200">
                    <FiCheckCircle className="text-(--text-brand) shrink-0 mt-0.5" size={14} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Button Action */}
          <div className="pt-2">
            <Link href="/about-us">
              <Button
                variant="primary"
                size="small"
                text="Visit Our Manufacturing Facility"
                endIcon={<FiArrowRight size={16} />}
                text_font_size="!text-xs"
              />
            </Link>
          </div>
        </div>

        {/* Right Card: Our Execution Process */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            {/* Header Title */}
            <h2 className="font-play font-bold text-xl sm:text-2xl text-gray-900 text-center mb-8">
              Our Execution Process
            </h2>

            {/* 5 Steps Flow Grid matching ServicesAndIndustries design */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
              {steps.map((step, idx) => (
                <div key={idx} className="relative flex flex-col items-center gap-3 group">
                  {/* Connecting Arrow between circles */}
                  {idx < steps.length - 1 && (
                    <div className="hidden lg:flex absolute top-10 sm:top-12 left-[calc(50%+42px)] w-[calc(100%-84px)] items-center z-0">
                      <div className="w-full h-[1px] bg-gray-300 relative">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 rotate-45 w-1.5 h-1.5 border-t border-r border-gray-400" />
                      </div>
                    </div>
                  )}

                  {/* Step Circle with Shadow */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white flex items-center justify-center border border-black/10 z-10 transition-transform duration-300 hover:scale-105 shadow-xs">
                    {/* Step Badge */}
                    <span className="absolute -top-1 -right-2 bg-[var(--text-brand)] text-white text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full shadow-md z-10 font-play whitespace-nowrap">
                      {step.step}
                    </span>
                    {/* Icon */}
                    <div className="text-[var(--text-brand)] transition-transform duration-300 group-hover:rotate-6">
                      {step.icon}
                    </div>
                  </div>

                  {/* Text Title */}
                  <h4 className="text-xs sm:text-sm text-center font-bold font-play text-(--text-secondary) capitalize leading-snug">
                    {step.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button Action */}
          <div className="flex justify-center pt-2">
            <Link href="/contact-us" onClick={handleScrollToQuote}>
              <Button
                variant="primary"
                size="small"
                text_font_size="!text-xs"
                text="Start Your PEB Project"
                endIcon={<FiArrowRight size={16} />}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingAndExecution;
