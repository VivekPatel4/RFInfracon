import React, { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Factory,
  Warehouse,
  FlaskConical,
  UtensilsCrossed,
  Sprout,
  Scissors,
  Car,
  Hammer,
  Cpu,
} from "lucide-react";
import { RenderLink } from "@/utils/utils";

interface IndustryCard {
  id: number;
  slug: string;
  icon: ReactNode;
  projectCount: string;
  title: string;
  description: ReactNode;
  features: string[];
  image: string;
}

const IndustriesGridSection: React.FC = () => {
  const industries: IndustryCard[] = [
    {
      id: 1,
      slug: "Manufacturing Industries",
      icon: <Factory className="w-8 h-8 text-(--bg-brand-alt)" />,
      projectCount: "15+",
      title: "Manufacturing Industries",
      description:
        "Manufacturing facilities require a robust and scalable infrastructure that can support the use of heavy machines, production lines and efficient workflow flow.Our PEB steel structures and industrial sheds solutions for industries that manufacture are built to support large load capacities and crane systems, as well as ventilation plans, and even potential expansion.",
      features: [
        "Large factory sheds with clear spans",
        "Heavy-duty steel structures designed for machines.",
        "Mezzanine platforms for production lines",
        "Efficient material movement layouts",
      ],
      image: "/industrial-served/manufacturing.png",
    },
    {
      id: 2,
      slug: "Warehousing & Logistics",
      icon: <Warehouse className="w-8 h-8 text-(--bg-brand-alt)" />,
      projectCount: "20+",
      title: "Warehousing & Logistics",
      description: (
        <>
          The rapid expansion of e-commerce and logistics hubs has increased the
          demand for modern warehouses and distribution facilities. Our{" "}
          <RenderLink
            text="PEB warehouse construction"
            url="https://rfinfra.com/services/warehouse-construction"
          />{" "}
          solutions are designed for high-volume storage, efficient goods
          movement, and scalable expansion for logistics operations.
        </>
      ),
      features: [
        "Warehouse buildings with large clear spans",
        "High-clearance storage structures",
        "Dock-ready logistics facilities",
        "Mezzanine storage systems",
      ],
      image: "/industrial-served/General-Warehouse-Industry.png",
    },
    {
      id: 3,
      slug: "Pharma & Chemical Industry",
      icon: <FlaskConical className="w-8 h-8 text-(--bg-brand-alt)" />,
      projectCount: "10+",
      title: "Pharma & Chemical Industry",
      description:
        "Chemical and pharmaceutical facilities require highly controlled infrastructure designed for safety, regulatory compliance, and process efficiency. Our industrial structures incorporate specialized ventilation, safety considerations, and optimized layouts for chemical and pharmaceutical operations.",
      features: [
        "Processing plant structures",
        "Chemical storage facilities",
        "Controlled manufacturing areas",
        "Access platforms for equipment",
      ],
      image: "/industrial-served/pharma.png",
    },
    {
      id: 4,
      slug: "Food Processing Industry",
      icon: <UtensilsCrossed className="w-8 h-8 text-(--bg-brand-alt)" />,
      projectCount: "12+",
      title: "Food Processing Industry",
      description: (
        <>
          Food processing facilities require infrastructure designed for hygiene,
          smooth operational flow, and large-scale processing equipment. Our{" "}
          <RenderLink
            text="PEB construction solutions"
            url="https://rfinfra.com/services/prefab-building-solutions"
          />{" "}
          provide durable structures with effective ventilation and optimized
          layouts for food production environments.
        </>
      ),
      features: [
        "Food processing units",
        "Packaging and storage facilities",
        "Raw material warehouses",
        "Cold storage integration structures",
      ],
      image: "/industrial-served/food-processing.png",
    },
    {
      id: 5,
      slug: "Agriculture & Cold Storage",
      icon: <Sprout className="w-8 h-8 text-(--bg-brand-alt)" />,
      projectCount: "18+",
      title: "Agriculture & Cold Storage",
      description: (
        <>
          The agriculture and cold storage sector depends on specialized
          infrastructure to protect perishable products and support large-scale
          storage. Our{" "}
          <RenderLink
            text="steel construction solutions"
            url="https://rfinfra.com/services/structural-steel-fabrication"
          />{" "}
          are designed for cold storage warehouses, agricultural storage
          facilities, and food supply infrastructure.
        </>
      ),
      features: [
        "Temperature-controlled warehouse structures",
        "Agricultural storage facilities",
        "Cold chain logistics infrastructure",
        "Agricultural distribution centers",
      ],
      image: "/industrial-served/Food.png",
    },
    {
      id: 6,
      slug: "Textile & Garments Industry",
      icon: <Scissors className="w-8 h-8 text-(--bg-brand-alt)" />,
      projectCount: "15+",
      title: "Textile & Garments Industry",
      description:
        "The textile and garment industry requires large-span factory spaces to support heavy machinery, production lines, and material storage. Our industrial shed solutions ensure efficient floor layouts, ventilation systems, and scalability for expanding production operations.",
      features: [
        "Fabric processing factories",
        "Garment manufacturing units",
        "Textile storage warehouses",
        "Machinery processing areas",
      ],
      image: "/industrial-served/Textile.png",
    },
    {
      id: 7,
      slug: "Automotive Workshops",
      icon: <Car className="w-8 h-8 text-(--bg-brand-alt)" />,
      projectCount: "8+",
      title: "Automotive Workshops & Service Facilities",
      description:
        "Automotive workshops and service centers require specially designed industrial structures capable of supporting heavy vehicles, maintenance equipment, and repair operations. Our PEB structures offer durability, clear-span layouts, and efficient workspace planning.",
      features: [
        "Vehicle maintenance workshops",
        "Automotive assembly units",
        "Equipment servicing bays",
        "Spare parts storage units",
      ],
      image: "/industrial-served/automotive.png",
    },
    {
      id: 8,
      slug: "Fabrication & Engineering Units",
      icon: <Hammer className="w-8 h-8 text-(--bg-brand-alt)" />,
      projectCount: "14+",
      title: "Fabrication & Engineering Units",
      description:
        "Fabrication and engineering workshops require strong industrial structures capable of supporting heavy equipment, welding processes, and material handling systems. Our steel structures are designed to handle high loads and demanding industrial operations.",
      features: [
        "Fabrication workshops",
        "Engineering production units",
        "Machine assembly facilities",
        "Steel processing units",
      ],
      image: "/industrial-served/Fabrication.png",
    },
    {
      id: 9,
      slug: "Future-Ready Industrial Structures",
      icon: <Cpu className="w-8 h-8 text-(--bg-brand-alt)" />,
      projectCount: "10+",
      title: "Engineering Industrial Structures for the Future",
      description:
        "Modern industries require buildings that are not only strong but also adaptable to future operational growth. At Ridhish Infracon, we design industrial structures with a forward-thinking approach that supports automation, expansion, and evolving production requirements.",
      features: [
        "Future expansion planning",
        "Equipment upgrade compatibility",
        "Structurally adaptable designs",
        "Operational efficiency optimization",
      ],
      image: "/industrial-served/future-industrial.png",
    },
  ];

  return (
    <section
      className="w-full bg-cover bg-center bg-no-repeat py-8 sm:py-12 md:py-16 lg:py-20"
      style={{ backgroundImage: "url('/industrial-served/bg.png')" }}
    >
      {/* Description */}
      <div className="relative z-10 w-ful mx-auto px-4 sm:px-6 lg:px-14 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center">
          <div className="flex flex-col items-center justify-center gap-6 md:gap-8 lg:gap-9 w-full max-w-7xl">
            <p className="w-full lg:w-[80%] font-opensans text-justify text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
              The requirements for industrial infrastructure vary greatly across
              industries. Warehouses for logistics, manufacturing units,
              processing plants, as well as engineering facilities all require
              structures that are designed to handle specific operational loads
              as well as safety standards, workflows and the future expansion
              requirements.
            </p>
            <p className="w-full lg:w-[80%] font-opensans text-justify text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
              We are at Ridhish Factory Infracon. We design and build {" "}
              <RenderLink
                text="PEB steel structures"
                url="https://rfinfra.com/services/peb-steel-buildings"
              />
              , industrial warehouses, sheds, and turnkey industrial
              construction projects that are tailored to the specific
              requirements of different industries. Our knowledge of Ahmedabad
              as well as Gujarat industrial corridors permits us to match the
              engineering of structural structures, fabrication and construction
              execution to real operational demands.
            </p>
            <p className="w-full lg:w-[80%] text-justify font-opensans text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
              From factories that manufacture and warehouses for logistics to
              pharma buildings or cold storage systems, our structures are
              designed to accommodate massive equipment, efficient material
              flow, and compliance requirements. long-term endurance.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-14">
        {/* Grid */}
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:gap-12">
          {industries.map((industry, index) => (
            <div
              key={industry.id}
              className="w-full bg-[#FBF4F4] rounded-lg border-[0.5px] border-[var(--text-primary)] grid grid-cols-1 lg:grid-cols-2 overflow-hidden"
            >
              {/* Content Section */}
              <div
                className={`p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 ${
                  index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                }`}
              >
                {/* Header */}
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#BA202826] rounded-[3px] p-2.5 sm:p-3 flex items-center justify-center shrink-0">
                    {industry.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[var(--text-secondary)]">
                    {industry.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base lg:text-lg font-opensans text-[var(--text-muted)] leading-relaxed">
                    {industry.description}
                  </p>
                </div>

                {/* Features Grid - One item per line */}
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  {industry.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 sm:gap-3"
                    >
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[var(--primary-background)] rounded flex items-center justify-center shrink-0">
                        <Check
                          className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[var(--text-white)]"
                          strokeWidth={3}
                        />
                      </div>
                      <span className="text-sm sm:text-base lg:text-lg text-[var(--text-primary)]">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Explore Link */}
                {/* <div className="mt-4">
                  <Link
                    suppressHydrationWarning
                    href={`/industrial-served/${industry.slug}`}
                    className="text-[var(--text-brand)] font-bold text-base sm:text-lg lg:text-xl hover:underline inline-flex items-center gap-2"
                  >
                    Explore →
                  </Link>
                </div> */}
              </div>

              {/* Image Section */}
              <div
                className={`w-full h-64 sm:h-80 md:h-96 lg:h-auto relative border-t-[0.5px] lg:border-t-0 ${
                  index % 2 === 0
                    ? "lg:border-l-[0.5px] lg:order-2"
                    : "lg:border-r-[0.5px] lg:order-1"
                } border-[var(--text-primary)] shrink-0 overflow-hidden min-h-64 lg:min-h-full`}
              >
                <Image
                  src={industry.image}
                  alt={industry.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Title and Description */}
      <div className="relative z-10 w-full bg-(--primary-foreground) mx-auto px-4 sm:px-6 lg:px-14 pt-16 md:pt-16 lg:pt-20">
        <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center">
          <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center w-full max-w-[92%]">
            <h2 className="w-full lg:w-[80%] text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] text-text-primary text-left">
              Build the Right Infrastructure for Your Industry
            </h2>
            <p className="w-full lg:w-[80%] font-opensans text-left text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
              Each industry faces its own particular operational challenges. the
              proper infrastructure is crucial in the long-term viability. Here
              at Ridhish Factory in Infracon we have a wealth of experience in
              PEB steel structures Industrial shed construction Warehouse
              development, warehouse construction, and{" "}
              <RenderLink
                text="turnkey EPC projects"
                url="https://www.rfinfra.com/services/turnkey-industrial-epc-projects"
              />{" "}
              enables us to build infrastructure customized to the needs of
              various industries. If your company is considering an
              establishment of a factory, warehouse project, or an expansion in
              the industrial sector Our engineering team can assist you in
              designing and implementing the ideal solution. Contact us now and
              discuss the industrial building project you want to build in
              Ahmedabad and Gujarat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesGridSection;
