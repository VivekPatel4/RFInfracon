"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import Button from "@/components/ui/Button";

interface ClientLogo {
  id: string;
  name: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

const trustedLogos: ClientLogo[] = [
  {
    id: "adani",
    name: "Adani",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/e/e4/Adani_2012_logo.png",
    alt: "Adani Logo",
    width: 120,
    height: 40,
  },
  {
    id: "tata",
    name: "TATA",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg",
    alt: "TATA Logo",
    width: 110,
    height: 40,
  },
  {
    id: "lt",
    name: "Larsen & Toubro",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/e/e5/Larsen%26Toubro_logo.svg",
    alt: "Larsen & Toubro Logo",
    width: 150,
    height: 40,
  },
  {
    id: "jindal",
    name: "Jindal Steel & Power",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/92/Jindal_Steel_and_Power_logo.svg",
    alt: "Jindal Steel & Power Logo",
    width: 140,
    height: 40,
  },
  {
    id: "essar",
    name: "Essar Steel",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/7/7b/Essar_Group_logo.svg",
    alt: "Essar Steel Logo",
    width: 120,
    height: 40,
  },
  {
    id: "vedanta",
    name: "Vedanta",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/9e/Vedanta_Resources_Logo.svg",
    alt: "Vedanta Logo",
    width: 130,
    height: 40,
  },
  {
    id: "amns",
    name: "AM/NS India",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/ArcelorMittal_logo.svg/320px-ArcelorMittal_logo.svg.png",
    alt: "AM/NS India Logo",
    width: 120,
    height: 40,
  },
];

const TrustedBusinessesSection: React.FC = () => {
  return (
    <section className="w-full px-4 md:px-8 my-6">
      <div className="max-w-7xl mx-auto rounded-2xl border border-gray-200/90 bg-white p-6 sm:p-8 shadow-xs">
        {/* Section Title */}
        <h2 className="text-center font-play text-xl sm:text-2xl font-bold text-(--text-secondary) mb-8 sm:mb-10">
          Trusted by Growing Industrial Businesses
        </h2>

        {/* Client Logos Mapped from Data Array */}
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-6 sm:gap-8 mb-8 px-2">
          {trustedLogos.map((logo) => (
            <div
              key={logo.id}
              className="flex items-center justify-center h-12 grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-105"
            >
              <Image
                src={logo.image}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="object-contain max-h-10 w-auto"
                unoptimized
              />
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <Link href="/about-us">
            <Button
              variant="primary"
              size="small"
              text="View More Clients & Associations"
              endIcon={<FiArrowRight size={16} />}
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TrustedBusinessesSection;
