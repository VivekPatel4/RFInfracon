"use client";

import React from "react";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import {
  Factory,
  Utensils,
  Wrench,
  Scissors,
  Warehouse,
  Package,
  Car,
  Building2,
  FlaskConical,
  TrendingUp,
  MapPin,
} from "lucide-react";
import Button from "@/components/ui/Button";

const industriesList = [
  { name: "Manufacturing", icon: <Factory className="w-4 h-4 text-(--text-brand) shrink-0" /> },
  { name: "Food Processing", icon: <Utensils className="w-4 h-4 text-(--text-brand) shrink-0" /> },
  { name: "Engineering & Fabrication", icon: <Wrench className="w-4 h-4 text-(--text-brand) shrink-0" /> },
  { name: "Textile Industry", icon: <Scissors className="w-4 h-4 text-(--text-brand) shrink-0" /> },
  { name: "Warehousing & Logistics", icon: <Warehouse className="w-4 h-4 text-(--text-brand) shrink-0" /> },
  { name: "Packaging & Printing", icon: <Package className="w-4 h-4 text-(--text-brand) shrink-0" /> },
  { name: "Automotive & Components", icon: <Car className="w-4 h-4 text-(--text-brand) shrink-0" /> },
  { name: "Industrial Processing", icon: <Building2 className="w-4 h-4 text-(--text-brand) shrink-0" /> },
  { name: "Pharma & Chemicals", icon: <FlaskConical className="w-4 h-4 text-(--text-brand) shrink-0" /> },
  { name: "Industrial Expansion", icon: <TrendingUp className="w-4 h-4 text-(--text-brand) shrink-0" /> },
];

const growthPoints = [
  "PEB structures",
  "Industrial warehouse buildings",
  "Factory sheds",
  "Steel fabrication systems",
  "Turnkey industrial construction",
];

const locationCorridorsLeft = ["Ahmedabad", "Sanand", "Changodar", "Naroda GIDC", "Bavla"];
const locationCorridorsRight = ["Dahej SEZ", "Vapi", "Rajkot", "Vadodara", "Mehsana"];

const IndustriesAndCorridors: React.FC = () => {
  const handleScrollToQuote = (e: React.MouseEvent) => {
    const element = document.getElementById("quote-form-section");
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section className="w-full px-4 md:px-8 my-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {/* Card 1: Industries We Serve */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/90 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between">
          <div>
            <h2 className="font-play font-bold text-xl sm:text-2xl text-gray-900 text-center mb-6 leading-snug">
              Industries We Serve
            </h2>

            <div className="grid grid-cols-2 gap-x-3 gap-y-4 mb-8">
              {industriesList.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-opensans text-gray-700 font-medium">
                  {item.icon}
                  <span className="line-clamp-1">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Link href="/services">
              <Button
                variant="primary"
                size="small"
                text="Explore Industry Solutions"
                endIcon={<FiArrowRight size={16} />}
                text_font_size="!text-xs"
              />
            </Link>
          </div>
        </div>

        {/* Card 2: Supporting Industrial Growth in Gujarat */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/90 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between">
          <div>
            <h2 className="font-play font-bold text-xl sm:text-2xl text-gray-900 text-center mb-6 leading-snug">
              Supporting Industrial Growth in Gujarat
            </h2>

            <div className="space-y-3 mb-6">
              <p className="font-opensans text-xs sm:text-sm text-gray-600 leading-relaxed">
                Ahmedabad and Gujarat continue to expand across manufacturing, warehousing, logistics, engineering, and processing industries.
              </p>
              <p className="font-opensans text-xs sm:text-sm text-gray-600 leading-relaxed">
                We help businesses develop scalable industrial infrastructure using modern pre-engineered building systems.
              </p>
            </div>

            <ul className="space-y-2.5 mb-8">
              {growthPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5 font-opensans text-xs sm:text-sm font-medium text-gray-800">
                  <FiCheckCircle className="text-(--text-brand) shrink-0 mt-0.5" size={16} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <Link href="/industries-served">
              <Button
                variant="primary"
                size="small"
                text="How We Support Industrial Growth"
                endIcon={<FiArrowRight size={16} />}
                text_font_size="!text-xs"
              />
            </Link>
          </div>
        </div>

        {/* Card 3: Serving Ahmedabad & Gujarat Corridors */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/90 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
          <div>
            <h2 className="font-play font-bold text-xl sm:text-2xl text-gray-900 text-center mb-6 leading-snug">
              Serving Ahmedabad & Gujarat Corridors
            </h2>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-6">
              {/* Left Locations */}
              <div className="space-y-3">
                {locationCorridorsLeft.map((loc, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-opensans text-gray-700 font-medium">
                    <MapPin className="w-4 h-4 text-(--text-brand) shrink-0" />
                    <span>{loc}</span>
                  </div>
                ))}
              </div>

              {/* Right Locations */}
              <div className="space-y-3">
                {locationCorridorsRight.map((loc, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-opensans text-gray-700 font-medium">
                    <MapPin className="w-4 h-4 text-(--text-brand) shrink-0" />
                    <span>{loc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Surrounding Industrial Zones footer line */}
            <div className="flex items-center gap-2 text-xs sm:text-sm font-opensans text-gray-700 font-medium mb-8">
              <MapPin className="w-4 h-4 text-(--text-brand) shrink-0" />
              <span>Surrounding Industrial Zones</span>
            </div>
          </div>

          <div className="pt-2 z-10">
            <Link href="/service-location" onClick={handleScrollToQuote}>
              <Button
                variant="primary"
                size="small"
                text="Request Site Discussion"
                endIcon={<FiArrowRight size={16} />}
                text_font_size="!text-xs"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesAndCorridors;
