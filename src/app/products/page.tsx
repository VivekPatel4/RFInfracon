import ImageBanner from "@/components/ui/ImageBanner";
import { Check, MapPin } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";
import { GetSeoByPage } from "@/axios/AxiosConfig";
import { constructMetadata } from "@/utils/seo";
import SEODataRenderer from "@/components/SEO/SEODataRenderer";
import Link from "next/link";
import { RenderLink } from "@/utils/utils";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await GetSeoByPage("products");
  return constructMetadata(seo, {
    title: "Products | RFInfracon",
    description: "Our Products",
  });
}

const SERVICE_LOCATIONS = [
  {
    name: "Ahmedabad",
    url: "/service-location/ahmedabad/peb-structure-manufacturer",
  },
  {
    name: "Sanand",
    url: "/service-location/ahmedabad/peb-structures-in-sanand",
  },
  {
    name: "Changodar",
    url: "/service-location/ahmedabad/peb-buildings-in-changodar",
  },
  {
    name: "Vatva GIDC",
    url: "/service-location/ahmedabad/peb-construction-in-vatva-gidc",
  },
  {
    name: "Naroda GIDC",
    url: "/service-location/ahmedabad/factory-shed-construction-in-naroda-gidc",
  },
  {
    name: "Bavla",
    url: "/service-location/ahmedabad/warehouse-construction-in-bavla",
  },
  {
    name: "Dahej SEZ",
    url: "/service-location/gujarat/peb-structure-services-in-dahej-sez",
  },
  {
    name: "Vapi",
    url: "/service-location/gujarat/industrial-shed-construction-in-vapi",
  },
  {
    name: "Rajkot",
    url: "/service-location/gujarat/peb-contractor-in-rajkot",
  },
  {
    name: "Vadodara",
    url: "/service-location/gujarat/industrial-shed-in-vadodara",
  },
  {
    name: "Mehsana",
    url: "/service-location/gujarat/industrial-shed-in-mehsana",
  },
];

const Page = async () => {
  const seo = await GetSeoByPage("products");
  interface ProductCard {
    id: number;
    title: string;
    description: React.ReactNode;
    features: React.ReactNode[];
    image: string;
  }

  const products: ProductCard[] = [
    {
      id: 1,
      title: "Primary Frames (Columns & Rafters)",
      description: (
        <>
          Primary frames are the main load-bearing structure of a{" "}
          <RenderLink
            text="PEB building"
            url="https://rfinfra.com/services/pre-engineered-buildings"
          />
          . These frames include columns and rafters designed to transfer loads
          safely to the foundation while supporting roof systems and operational
          loads.
        </>
      ),
      features: [
        "Heavy machinery loads",
        "Large clear spans",
        "Crane systems",
        "Multi-bay industrial structures",
      ],
      image: "/Products/Primary-Frames.png",
    },
    {
      id: 2,
      title: "Purlins & Girts",
      description: (
        <>
          Purlins and girts are secondary structural members that support roofing
          sheets and wall cladding systems in a{" "}
          <RenderLink
            text="PEB structure"
            url="https://rfinfra.com/services/structural-steel-fabrication"
          />
          . These components play a critical role in maintaining structural
          stability and load distribution while reducing the overall weight of the
          building.
        </>
      ),
      features: [
        "High strength-to-weight performance",
        "Efficient roof and wall support",
        "Faster installation during erection",
        "Improved durability in industrial environments",
      ],
      image: "/Products/Purlins-Girts.png",
    },
    {
      id: 3,
      title: "Roofing Sheets",
      description:
        "Roofing systems protect industrial buildings from environmental conditions while maintaining structural efficiency. Our industrial roofing sheets are designed for weather resistance, structural durability, and long service life.",
      features: [
        "Industrial factory sheds",
        <RenderLink
          text="PEB warehouse buildings"
          url="https://rfinfra.com/services/warehouse-construction"
        />,
        "Logistics storage facilities",
        "Manufacturing plants",
      ],
      image: "/Products/Roofing-Sheets.png",
    },
    {
      id: 4,
      title: "Wall Cladding Panels",
      description:
        "Wall cladding panels provide protection and insulation for industrial structures while maintaining structural integrity.",
      features: [
        "Durable weather protection",
        "Improved building aesthetics",
        "Structural stability for large spans",
        "Efficient integration with PEB steel frames",
      ],
      image: "/Products/Wall-Cladding-Panels.png",
    },
    {
      id: 5,
      title: "Mezzanine Floors",
      description:
        "Mezzanine floors are widely used in industrial buildings to maximize vertical space and increase usable floor area without expanding the building footprint.",
      features: [
        "Storage platforms",
        "Production extensions",
        "Office floors inside factories",
        "Warehouse inventory management",
      ],
      image: "/Products/Mezzanine-Floors.png",
    },
    {
      id: 6,
      title: "Steel Staircases & Platforms",
      description:
        "Industrial buildings require safe and durable access systems for maintenance, operations, and equipment handling. We fabricate steel staircases and industrial platforms designed for reliability and operational safety in demanding industrial environments.",
      features: [
        "Factory maintenance platforms",
        "Equipment access staircases",
        "Mezzanine access systems",
        "Warehouse inspection platforms",
      ],
      image: "/Products/Steel-Staircases-Platforms.png",
    },
    {
      id: 7,
      title: "Applications of Our PEB Products",
      description:
        "Our structural components are used in a wide range of industrial infrastructure projects, including various sectors that require strong, scalable, and efficient building systems.",
      features: [
        "Manufacturing factories",
        "Industrial sheds",
        "Warehouse buildings",
        "Logistics and distribution centers",
        "Food processing plants",
        "Pharma manufacturing units",
        "Engineering workshops",
        "Automotive production facilities",
      ],
      image: "/Products/Applications-of-Our-PEB-Products.png",
    },
  ];

  return (
    <>
      <SEODataRenderer seo={seo} />
      <div>
        <div>
          <ImageBanner
            backgroundImage="/Products/banner.png"
            breadcrumbText="OUR PRODUCTS"
            children={
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
                <span className="text-(--text-brand)">
                  Industrial Steel Building
                </span>
                <br />
                <span className="text-(--text-white)">
                  Components & PEB Products
                </span>
              </h1>
            }
          />
        </div>

        <section className="w-full py-8 sm:py-12 md:py-16 lg:py-20">
          <div className="relative z-10 w-ful mx-auto px-4 sm:px-6 lg:px-14">
            <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center">
              <div className="flex flex-col items-center justify-center gap-6 md:gap-8 lg:gap-9 w-full max-w-7xl">
                <p className="w-full lg:w-[80%] font-opensans text-justify text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
                  Modern industrial buildings rely on the highest quality
                  structural components. In Ridhish Factory, Infracon produces
                  and sells high-performance Pre-Engineered Building (PEB)
                  components that are designed for warehouses, factories and
                  industrial buildings throughout Ahmedabad as well as Gujarat.
                </p>
                <p className="w-full lg:w-[80%] font-opensans text-justify text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
                  The PEB products are designed to provide the stability of the
                  structure, speedier installation and durability in the
                  harshest industrial conditions. From structural frames for
                  primary construction to mezzanine and roofing systems, each
                  component is constructed using the strictest quality standards
                  and intelligent use.
                </p>
                <p className="w-full lg:w-[80%] text-justify font-opensans text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
                  These elements form the basis of warehouses, industrial shed
                  constructions, factories, as well as the{" "}
                  <RenderLink
                    text="turnkey EPC projects"
                    url="https://www.rfinfra.com/services/turnkey-industrial-epc-projects"
                  />
                  , which allow for rapid project execution and the ability to
                  expand infrastructure to support modern industries.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full max-w-screen-2xl mx-auto px-6 md:px-10 pt-8 sm:pt-12 md:pt-16 lg:pt-20">
            <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:gap-12 xl:gap-14">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 overflow-hidden"
                >
                  <div
                    className={`p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 ${
                      index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="space-y-4">
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-(--text-secondary)">
                        {product.title}
                      </h3>
                      <p className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-muted) leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:gap-4">
                      {product.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2.5 sm:gap-3"
                        >
                          <div className="w-5 h-5 sm:w-6 sm:h-6 bg-(--primary-background) rounded flex items-center justify-center shrink-0">
                            <Check
                              className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-(--text-white)"
                              strokeWidth={3}
                            />
                          </div>
                          <span className="text-sm sm:text-base lg:text-lg text-(--text-primary)">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`w-full h-64 sm:h-80 md:h-96 lg:h-auto relative ${
                      index % 2 === 0
                        ? "lg:border-l-[0.5px] lg:order-2"
                        : "lg:border-r-[0.5px] lg:order-1"
                    }  rounded-lg shrink-0 overflow-hidden min-h-64 lg:min-h-full`}
                  >
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="px-6 md:px-10 pt-8 sm:pt-12 md:pt-16 lg:pt-20">
            <div className="bg-[#BA202824] rounded-4xl px-6 py-12 md:p-16 relative overflow-hidden">
              <div className="absolute inset-0 z-0 opacity-40">
                <Image
                  src="/Products/Section2BG.svg"
                  alt="Background Pattern"
                  fill
                  className="object-cover"
                />
              </div>

              <div className=" relative z-10">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold max-w-3xl mx-auto mb-6 sm:mb-10">
                  Why Choose Ridhish Factory Infracon for PEB Components
                </h2>
                <div className="grid gap-4 md:gap-6 max-w-3xl mx-auto">
                  {[
                    "Precision engineered structural components",
                    "High strength steel fabrication",
                    "Faster project installation timelines",
                    "Compatibility with industrial PEB structures",
                    "Reliable performance for heavy industrial operations",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="shrink-0 mt-1">
                        <Image
                          src="/Service/service-true-icon.png"
                          alt="Background Pattern"
                          width={24}
                          height={24}
                          className="object-cover"
                        />
                      </div>
                      <p className="text-base md:text-lg font-opensans text-gray-800 font-medium leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <section className="bg-(--primary-foreground) px-6 md:px-10 pt-8 sm:pt-12 md:pt-16 lg:pt-20 border-y border-gray-100/50">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col items-center text-center mb-12">
                <div className="w-16 h-16 bg-[#BA202815] rounded-2xl flex items-center justify-center mb-6">
                  <MapPin className="text-(--text-brand) w-8 h-8" />
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-secondary) mb-5">
                  Supporting Industrial Infrastructure Across Gujarat
                </h2>
                <p className="text-(--text-secondary) font-opensans max-w-3xl text-sm md:text-base leading-relaxed">
                  Our PEB components and structural systems support projects
                  across major industrial areas including:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">
              {SERVICE_LOCATIONS.map((location, index) => (
                <Link
                  key={index}
                  href={location.url}
                  className="flex items-center justify-center p-3 md:p-4 bg-(--bg-primary) border border-(--text-brand) rounded-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-(--text-secondary) font-opensans font-bold text-sm md:text-base whitespace-nowrap">
                    {location.name}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <div className="relative z-10 w-full bg-(--primary-foreground) mx-auto px-6 md:px-10 pt-8 sm:pt-12 md:pt-16 lg:pt-20">
            <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center">
              <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center w-full max-w-[92%]">
                <h2 className="w-full lg:w-[80%] text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] text-text-primary text-left">
                  Build Reliable Industrial Structures with the Right Components
                </h2>
                <p className="w-full lg:w-[80%] font-opensans text-left text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
                  Strong industrial buildings start with strong structural
                  components. The performance of PEB steel buildings,
                  warehouses, and industrial sheds depends on the accuracy,
                  durability, and engineering quality of the components used.
                </p>
                <p className="w-full lg:w-[80%] font-opensans text-left text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
                  At Ridhish Factory Infracon, our PEB products are designed to
                  support efficient construction, reliable performance, and
                  scalable industrial growth
                </p>
                <p className="w-full lg:w-[80%] font-opensans text-left text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
                  If you are planning a factory building, warehouse project, or
                  industrial expansion, our engineering team can help you select
                  the right structural components for your project.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Page;
