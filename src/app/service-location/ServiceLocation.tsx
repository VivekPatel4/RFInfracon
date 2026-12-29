"use client";

import Image from "next/image";
import ImageBanner from "@/components/ui/ImageBanner";
import { Check } from "lucide-react";
import { MdLocationOn } from "react-icons/md";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppSelector } from "@/store/hooks";
import { SERVICE_LOCATION, SERVICES } from "@/Constant/Data";
import { getGoogleMapsLink } from "@/utils/utils";

const ServiceLocation = () => {
  const router = useRouter();
  const { contactInfo } = useAppSelector((state) => state.contactInfo);
  const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

  // const locations = [
  //   "PEB Structure Manufacturer in Ahmedabad",
  //   "Industrial Shed Manufacturer in Ahmedabad",
  //   "Warehouse Construction in Ahmedabad",
  //   "Ahmedabad Industrial Belt",
  //   "PEB Buildings in Changodar",
  //   "PEB Structures in Sanand",
  //   "PEB Construction in Vatva GIDC",
  //   "Factory Shed Construction in Naroda GIDC",
  //   "PEB Structure in Odhav GIDC",
  //   "PEB Construction in Kathwada GIDC",
  //   "Industrial Construction in Aslali",
  //   "Warehouse Construction in Bavla",
  // ];

  return (
    <>
      <ImageBanner
        backgroundImage="/service-location/banner.png"
        breadcrumbText="SERVICE LOCATION"
        children={
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
            <span className="text-(--text-white)">Building Gujarat's</span>
            <br />
            <span>Industrial Infrastructure </span>
          </h1>
        }
        description=""
      />
      <section className="relative p-12 md:py-16 px-8 sm:px-12 lg:px-20 bg-(--primary-foreground) overflow-hidden">
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Content */}
            <div className="w-full lg:w-2/3 space-y-6">
              <h4 className="text-(--primary-background) font-bold uppercase tracking-wider text-sm md:text-base">
                Headquarters
              </h4>
              <h2 className="text-3xl md:text-4xl font-bold text-(--text-primary)">
                Ahmedabad Industrial Presence
              </h2>
              <p className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed whitespace-pre-line">
                As Gujarat's commercial capital, Ahmedabad and its surrounding
                industrial areas form the core of our operations. We serve all
                major industrial estates and GIDC zones in the Ahmedabad region.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SERVICE_LOCATION.slice(0, 11).map((item, index) => {
                  return (
                    <Link
                      key={index}
                      className="group flex items-start gap-3 bg-(--bg-quinary) p-4 rounded-md border border-gray-100 hover:shadow-sm group cursor-pointer hover:bg-(--primary-background) transition-all"
                      href={`/service-location/${item.location}/${item.slug}`}
                    >
                      <Image
                        src="/Service/service-true-icon.png"
                        alt="Check"
                        width={20}
                        height={20}
                        className="w-5 h-5 md:w-6 md:h-6 group-hover:filter group-hover:invert transition-all"
                      />
                      <span className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed whitespace-pre-line group-hover:text-(--text-white) transition-all">
                        {item.hero.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right Content - Offices Card */}
            <div className="w-full lg:w-1/3">
              <div className="bg-(--bg-quinary) p-6 md:p-8 rounded-md relative z-20 space-y-6">
                <h3 className="text-xl font-bold text-(--text-primary)">
                  Our Locations
                </h3>

                {/* Corporate Office */}
                <div className="flex items-start gap-4">
                  <MdLocationOn className="text-(--text-brand) shrink-0 mt-1 w-6 h-6" />
                  <div>
                    <h4 className="text-lg font-bold text-(--text-primary)">
                      Corporate Office
                    </h4>
                    <Link
                      href={getGoogleMapsLink(
                        info?.mapLink,
                        info?.address || "A-28-29, Swastik Ind Park, Kuha, Kuha Daskroi, Ahmedabad, Gujarat - 382433"
                      )}
                      target="_blank"
                      suppressHydrationWarning
                      rel="noopener noreferrer"
                      className="text-(--text-secondary) text-sm font-opensans mt-1 leading-relaxed hover:text-(--text-brand) transition-colors duration-300 block"
                    >
                      {info?.address || "A-28-29, Swastik Ind Park, Kuha, Kuha Daskroi, Ahmedabad, Gujarat - 382433"}
                    </Link>
                  </div>
                </div>

                {/* Manufacturing Plant */}
                <div className="flex items-start gap-4">
                  <MdLocationOn className="text-(--text-brand) shrink-0 mt-1 w-6 h-6" />
                  <div>
                    <h4 className="text-lg font-bold text-(--text-primary)">
                      Manufacturing Plant
                    </h4>
                    <Link
                      href={getGoogleMapsLink(
                        info?.manufacturingMapLink,
                        info?.manufacturingAddress || "Survey No. 1021, Gunja–Ralisna Road, Gunja, Visnagar, Mehsana, Gujarat – 384315"
                      )}
                      target="_blank"
                      suppressHydrationWarning
                      rel="noopener noreferrer"
                      className="text-(--text-secondary) text-sm font-opensans mt-1 leading-relaxed hover:text-(--text-brand) transition-colors duration-300 block"
                    >
                      {info?.manufacturingAddress || "Survey No. 1021, Gunja–Ralisna Road, Gunja, Visnagar, Mehsana, Gujarat – 384315"}
                    </Link>
                  </div>
                </div>

                <div className="border-t border-gray-200 my-6"></div>

                <h4 className="text-xl font-bold text-(--text-primary) mb-4">
                  Services We Provide
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-2">
                  {SERVICES.length > 0 &&
                    SERVICES.map((service, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-(--text-secondary)"></span>
                        <span className="text-(--text-secondary) font-opensans">
                          {service}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Bottom Right Image */}
        <div className="hidden lg:block absolute bottom-0 right-0 z-0 w-[30%] max-w-[400px] pointer-events-none">
          <Image
            src="/service-location/location.svg"
            alt="Infrastructure Illustration"
            width={600}
            height={400}
            className="w-full h-auto object-contain"
          />
        </div>
        <div className="lg:hidden absolute bottom-0 right-0 z-0 w-2/3 opacity-20 pointer-events-none">
          <Image
            src="/service-location/location.svg"
            alt="Infrastructure Illustration"
            width={400}
            height={300}
            className="w-full h-auto object-contain"
          />
        </div>
      </section>
      <section className="py-12 md:py-16 bg-[#F9F9F9] px-4 md:px-8 lg:px-20">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <h4 className="text-(--text-brand) font-medium text-lg md:text-xl mb-3">
              Statewide Coverage
            </h4>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-secondary) mb-6">
              Gujarat Industrial Corridors
            </h2>
            <p className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed whitespace-pre-line">
              Our presence extends across Gujarat's major industrial zones,
              ensuring timely project execution and local support.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: "Factory Setup in Gujarat",
                description:
                  "Comprehensive robust infrastructure and PEB factory setups across Gujarat's thriving manufacturing hubs, ensuring reliable industrial environments.",
                slug: "/service-location/factory-setup-company",
              },
              {
                title: "Dahej SEZ",
                description:
                  "Specialized construction solutions for chemical and manufacturing units in Dahej Special Economic Zone, fully compliant with stringent safety standards.",
                slug: "/service-location/peb-structure-services-in-dahej-sez",
              },
              {
                title: "Vapi Industrial Estate",
                description:
                  "Expert infrastructure services for one of Asia's largest industrial estates, catering to the diverse needs of chemical and allied manufacturing sectors.",
                slug: "/service-location/industrial-shed-construction-in-vapi",
              },
              {
                title: "Rajkot (Shapar-Veraval)",
                description:
                  "Tailored PEB industrial structures supporting Rajkot's vibrant engineering, automobile parts, and machine tool manufacturing ecosystem.",
                 slug: "/service-location/peb-contractor-in-rajkot",
              },
              {
                title: "Vadodara (Makarpura/Savli)",
                description:
                  "End-to-end industrial park and warehouse construction in Vadodara's key nodes, supporting the heavy engineering and pharmaceutical industries.",
                 slug: "/service-location/industrial-shed-in-vadodara",
              },
              {
                title: "Mehsana Industrial Area",
                description:
                  "Developing modern manufacturing infrastructure and factory sheds in Mehsana's rapidly growing automobile and general engineering clusters.",
                 slug: "/service-location/industrial-shed-in-mehsana",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-(--primary-foreground) p-6 md:p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-(--primary-light) rounded-md flex items-center justify-center">
                    <MdLocationOn className="text-(--text-brand) w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  {/* <span className="text-xs font-semibold text-(--text-brand)">
                    25+ Projects
                  </span> */}
                </div>
                <h3 className="w-fit text-xl sm:text-2xl cursor-pointer hover:text-(--text-brand) transition-all font-bold text-(--text-primary) mb-3">
                  <Link href={item.slug} className="inline-block">
                    {item.title}
                  </Link>
                </h3>

                <p className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed whitespace-pre-line">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12 md:py-16 bg-(--primary-foreground) px-4 md:px-8 lg:px-20">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center mb-10 md:mb-14">
            <h4 className="text-(--text-brand) font-medium text-lg md:text-xl mb-3">
              Coverage Area
            </h4>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-secondary) mb-6">
              Our Gujarat Footprint
            </h2>
            <p className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed whitespace-pre-line">
              With projects completed across the state, we understand the unique
              requirements of each industrial region.
            </p>
          </div>

          {/* Main Content Box */}
          <div className="bg-(--bg-quinary) rounded-2xl p-8 md:p-12 lg:p-16 text-center">
            {/* Icon */}
            <div className="flex justify-center mb-6 md:mb-8">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-(--primary-light) rounded-full flex items-center justify-center">
                <MdLocationOn className="text-(--text-brand) w-8 h-8 md:w-10 md:h-10" />
              </div>
            </div>

            {/* Content */}
            <h3 className="text-2xl md:text-3xl font-bold text-(--text-secondary) mb-4">
              Pan-Gujarat Service Coverage
            </h3>
            <p className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed whitespace-pre-line mb-10 md:mb-12">
              From the Kutch region in the west to the tribal belt in the east,
              from Mehsana in the north to Valsad in the south – RF Infracon
              serves industries across all of Gujarat's major industrial zones.
            </p>

            {/* City Tags */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-5 max-w-4xl mx-auto">
              {[
                "Ahmedabad",
                "Vadodara",
                "Rajkot",
                "Surat",
                "Mehsana",
                "Vapi",
                "Dahej",
                "Morbi",
              ].map((city, index) => (
                <span
                  key={index}
                  className="bg-(--primary-light) font-opensans text-(--text-brand) px-6 py-2 md:px-8 md:py-3 rounded-md text-sm md:text-base font-medium transition-colors hover:bg-[#e0b8ba]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>{" "}
    </>
  );
};

export default ServiceLocation;
