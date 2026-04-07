import Image from "next/image";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  Users,
  Ruler,
  Factory,
  ClipboardCheck,
  Construction,
  PackageCheck,
  Building2,
  ShieldCheck,
  Boxes,
} from "lucide-react";
import ImageBanner from "@/components/ui/ImageBanner";

import type { Metadata } from "next";
import { GetSeoByPage } from "@/axios/AxiosConfig";
import ComingSoon from "@/components/Layout/coming-soon";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await GetSeoByPage("capabilities");

  if (!seo) {
    return {
      title: "Capabilities | RFInfracon",
      description: "Our Capabilities",
    };
  }

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

const data = [
  {
    title: "Design & Engineering",
    description:
      "Every productive industrial structure is built with solid engineering. The company's Engineering and design capabilities are focused on constructing structural solutions that are able to balance the strength of a structure, its cost efficiency, and operational efficiency.",
    icon: <Ruler className="w-8 h-8 text-(--bg-brand-alt)" />,
    items: [
      "Analysis of structural loads",
      "Machinery load requirements",
      "Clear span optimisation",
      "Future expansion capability",
      "Environmental and wind load considerations",
    ],
  },
  {
    title: "Fabrication Facility",
    description:
      "The precision of fabrication is a crucial part of the efficiency and efficiency of structures in the industrial sector. The steel manufacturing capabilities of our firm assure precision in the production of structural elements utilised in PEB structures Industrial sheds, industrial buildings, and building warehouses.",
    icon: <Factory className="w-8 h-8 text-(--bg-brand-alt)" />,
    items: [
      "High-precision cutting as well as drilling steel parts",
      "Structural welds and assembly",
      "The creation of frames for primary as well as secondary members",
      "Mezzanine structures as well as industrial platforms",
    ],
  },
  {
    title: "Quality Assurance",
    description:
      "Industrial structures need to function consistently for years under the most demanding operating conditions. Our quality assurance procedure assures that the structural components, fabrication techniques and practices for installation adhere to strict engineering standards.",
    icon: <ShieldCheck className="w-8 h-8 text-(--bg-brand-alt)" />,
    items: [
      "Structural accuracy during fabrication",
      "Inspecting connections and welded joints",
      "Accuracy of dimensions of components made from steel",
      "Complying with construction industry standards",
    ],
  },
  {
    title: "Materials & Specifications",
    description:
      "The quality of the material directly affects the endurance and performance of industrial structures. Our design approach to construction is based on using premium steel for structural construction and engineering-designed building material appropriate for industrial settings.",
    icon: <Boxes className="w-8 h-8 text-(--bg-brand-alt)" />,
    items: [
      "Structural steel grades suitable for industrial loads",
      "Cladding and roofing made of durable materials",
      "Protective coats to ensure corrosion resistance",
      "Structured components that work with PEB building systems",
    ],
  },
  {
    title: "Safety Standards",
    description:
      "Safety is an important aspect in industrial construction and the construction of infrastructure.Our construction methods are based on the safety of construction as well as structural stability and adherence to industrial safety regulations. ",
    icon: <Construction className="w-8 h-8 text-(--bg-brand-alt)" />,
    items: [
      "Controlled erection processes",
      "Secure handling of steel structural components",
      "The roofing and system of cladding",
      "Secure access systems for staircases and platforms",
    ],
  },
  {
    title: "Delivering Reliable Industrial Infrastructure",
    description:
      "The success of a project in the industrial sector is dependent on the accuracy of engineering, the quality of fabrication, and coordinated implementation. In Ridhish Factory, our capabilities blend design engineering, fabrication skills, and quality control for materials and construction safety to create solid industrial infrastructure.",
    icon: <Building2 className="w-8 h-8 text-(--bg-brand-alt)" />,
    items: [
      "Factory setup projects",
      "Industrial shed construction",
      "Warehouse development",
      "Turnkey industrial EPC projects",
    ],
  },
];

const page = () => {
  return (
    <div className="flex flex-col items-center justify-start w-full bg-(--bg-primary)">
      <ImageBanner
        backgroundImage="/capabilities/banner.png"
        breadcrumbText="KNOWLEDGE HUB"
        children={
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
            <span className="text-(--text-brand)">Engineering Expertise</span>{" "}
            <span className="text-(--text-white)">for </span>
            <br />
            <span className="text-(--text-white)">
              Industrial Construction & PEB Projects
            </span>
          </h1>
        }
        // description="Industrial construction is more than steel for structural construction and fabrication, and requires precision engineering along with coordinated execution and a stringent standard of quality.
        // Here at Ridhish Factory Infracon, our capabilities blend design engineering, structural fabrication, quality control and industrial safety standards to provide dependable infrastructure for warehouses, factories and industrial installations."
      />

      <div className="relative z-10 w-full bg-(--bg-quinary) mx-auto px-4 sm:px-6 lg:px-14 py-16 md:py-20 lg:py-20">
        {/* Description */}
        <div className="relative z-10 w-ful mx-auto px-4 sm:px-6 lg:px-14 py-4">
          <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center">
            <div className="flex flex-col items-center justify-center gap-6 md:gap-8 lg:gap-9 w-full max-w-7xl">
              <p className="w-full lg:w-[80%] font-opensans text-justify text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
                Industrial construction is more than steel for structural
                construction and fabrication, and requires precision engineering
                along with coordinated execution and a stringent standard of
                quality. Here at Ridhish Factory Infracon, our capabilities
                blend design engineering, structural fabrication, quality
                control and industrial safety standards to provide dependable
                infrastructure for warehouses, factories and industrial
                installations.
              </p>
              <p className="w-full lg:w-[80%] font-opensans text-justify text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
                Our comprehensive approach guarantees that each PEB steel
                structure warehouse structure, industrial shed and turnkey EPC
                construction project can be completed with precision engineering
                as well as construction efficiency and long-term structural
                durability.
              </p>
              <p className="w-full lg:w-[80%] text-justify font-opensans text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
                From the initial design phase to final installation, our
                capabilities help support the development of industrial
                infrastructure across Ahmedabad and other major industrial
                regions within Gujarat.
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-10">
          {/* <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none">
                        <Image
                            src="/capabilities/background.png"
                            alt=""
                            className="w-full h-full object-contain"
                            width={1000}
                            height={1000}
                        />
                    </div> */}
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-screen-2xl gap-6 mt-16 relative">
              {data.map((item, i) => (
                <Card
                  key={i}
                  title={item.title}
                  description={item.description}
                  icon={item?.icon}
                  items={item.items}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col items-center gap-12 md:gap-8 py-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <Badge
            text="Our Process"
            variant="neutral"
            className="font-opensans"
          />
          <h2 className="text-3xl md:text-4xl font-bold text-(--text-secondary)">
            From Concept to Completion
          </h2>
          <p className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed whitespace-pre-line">
            End-to-end project execution with precision
          </p>
        </div>

        {/* Timeline Steps */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-12 md:gap-x-5 md:gap-y-12 relative px-4 md:px-10">
          <div className="md:hidden absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-red-100/50 z-0" />
          {[
            {
              step: "01",
              title: "CONSULTATION",
              description: "Understand requirements and site conditions",
              icon: <Users className="w-10 h-10 text-(--bg-brand-alt)" />,
            },
            {
              step: "02",
              title: "Design",
              description: "Create optimized structural designs",
              icon: <Ruler className="w-10 h-10 text-(--bg-brand-alt)" />,
            },
            {
              step: "03",
              title: "Fabrication",
              description: "Precision manufacturing in our facility",
              icon: <Factory className="w-10 h-10 text-(--bg-brand-alt)" />,
            },
            {
              step: "04",
              title: "Quality Check",
              description: "Rigorous inspection before dispatch",
              icon: (
                <ClipboardCheck className="w-10 h-10 text-(--bg-brand-alt)" />
              ),
            },
            {
              step: "05",
              title: "Erection",
              description: "On-site assembly by skilled teams",
              icon: (
                <Construction className="w-10 h-10 text-(--bg-brand-alt)" />
              ),
            },
            {
              step: "06",
              title: "Handover",
              description: "Final inspection and documentation",
              icon: (
                <PackageCheck className="w-10 h-10 text-(--bg-brand-alt)" />
              ),
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center gap-4 flex-1 relative z-10 bg-(--bg-primary) md:bg-transparent px-3 py-5 w-full md:w-auto"
            >
              {index < 5 && (
                <div
                  className={`hidden md:block absolute top-[60px] left-1/2 w-[calc(100%+1.25rem)] h-0.5 bg-red-100/50 -z-10 ${index === 2 ? "md:hidden lg:block" : ""}`}
                />
              )}
              <div className="w-20 h-20 bg-(--bg-brand-soft) border border-(--bg-brand-alt) flex items-center justify-center relative shadow-sm">
                {item.icon}
              </div>
              <span className="text-lg font-medium text-(--text-secondary)">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-(--text-secondary) uppercase">
                {item.title}
              </h3>
              <p className="text-sm text-(--text-secondary) font-opensans max-w-[200px] md:max-w-[170px] line-clamp-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
    // <ComingSoon />
  );
};

export default page;
