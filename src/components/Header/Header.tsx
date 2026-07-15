"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";
import { faInstagram, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAppSelector } from "@/store/hooks";
import { serviceData, SERVICE_LOCATION } from "@/Constant/Data";
import { formatPhoneNumber, handleEmailClick } from "@/utils/utils";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [openSubDropdown, setOpenSubDropdown] = useState<number | null>(null);
  const [dropdownSide, setDropdownSide] = useState<"left" | "right">("right");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { contactInfo } = useAppSelector((state) => state.contactInfo);

  const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

  const isActive = (path: string) =>
    pathname === path || pathname?.startsWith(`${path}/`);

  // Group SERVICE_LOCATION by location
  const groupedServiceLocations = SERVICE_LOCATION.reduce(
    (acc: any, item: any) => {
      const loc =
        item.location.charAt(0).toUpperCase() + item.location.slice(1);
      if (!acc[loc]) acc[loc] = [];
      acc[loc].push({
        name: item.hero.title,
        href: `/service-location/${item.location}/${item.slug}`,
      });
      return acc;
    },
    {},
  );

  // Navigation Links
  const navLinks = [
    { name: "Home", href: "/", active: pathname === "/" },
    { name: "About Us", href: "/about-us", active: isActive("/about-us") },
    {
      name: "Projects",
      href: "/projects",
      active: isActive("/projects"),
    },
    {
      name: "Services",
      href: "/services",
      active: isActive("/services"),
      dropdown: serviceData.map((service: any) => ({
        name: service.title,
        href: `/services/${service.slug}`,
      })),
    },
    {
      name: "Products",
      href: "/products",
      active: isActive("/products"),
      // dropdown: [
      //     { name: 'Primary Frames (Columns & Rafters)', href: '/products/primary-frames' },
      //     { name: 'Purlins & Girts', href: '/products/purlins-girts' },
      //     { name: 'Roofing Sheets', href: '/products/roofing-sheets' },
      //     { name: 'Wall Cladding Panels', href: '/products/wall-cladding-panels' },
      //     { name: 'Mezzanine Floors', href: '/products/mezzanine-floors' },
      //     { name: 'Steel Staircases & Platforms', href: '/products/steel-staircases-platforms' },
      // ]
    },
    {
      name: "Industries Served",
      href: "/industrial-served",
      active: isActive("/industrial-served"),
      // dropdown: [
      //     { name: 'Manufacturing Industries', href: '/industrial-served/manufacturing-industries' },
      //     { name: 'Warehousing & Logistics', href: '/industrial-served/warehousing-logistics' },
      //     { name: 'Pharma & Chemical', href: '/industrial-served/pharma-chemical' },
      //     { name: 'Food Processing', href: '/industrial-served/food-processing' },
      //     { name: 'Agriculture & Cold Storage', href: '/industrial-served/agriculture-cold-storage' },
      //     { name: 'Textile & Garments', href: '/industrial-served/textile-garments' },
      //     { name: 'Automotive Workshops', href: '/industrial-served/automotive-workshops' },
      //     { name: 'Fabrication & Engineering Units', href: '/industrial-served/fabrication-engineering-units' },
      // ]
    },
    {
      name: "Capabilities",
      href: "/capabilities",
      active: isActive("/capabilities"),
    },
    {
      name: "Service Location",
      href: "/service-location",
      active: isActive("/service-location"),
      dropdown: Object.entries(groupedServiceLocations).map(
        ([location, items]: [any, any]) => ({
          name: location,
          href: "#",
          isGroup: true,
          subItems: items,
        }),
      ),
    },
    { name: "Blog", href: "/blogs", active: isActive("/blogs") },
    {
      name: "Contact Us",
      href: "/contact-us",
      active: isActive("/contact-us"),
    },
  ];

  const isTransparentHeaderPage =
    pathname === "/" ||
    isActive("/about-us") ||
    isActive("/projects") ||
    isActive("/products") ||
    isActive("/industrial-served") ||
    isActive("/capabilities") ||
    isActive("/contact-us") ||
    isActive("/pebgujarat") ||
    isActive("/landing-page") ||
    pathname === "/services" ||
    pathname === "/service-location" ||
    pathname === "/blogs";

  const isWhiteHeaderPage = !isTransparentHeaderPage;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 w-full z-50">
        <div
          className={`w-full px-4 md:px-8 py-4 backdrop-blur-xs border-b transition-all duration-300 ${isScrolled || isWhiteHeaderPage || isMenuOpen ? "bg-white border-gray-200 shadow-md" : "bg-white/10 border-white/10"}`}
        >
          <div className=" flex flex-row justify-between items-center gap-2 md:gap-6">
            <div className="relative shrink-0">
              <div className="md:p-2 flex flex-col gap-2 items-center justify-start">
                <Link suppressHydrationWarning href={"/"}>
                  <Image
                    src="/logo.png"
                    alt="RF Infracon"
                    width={200}
                    height={200}
                    className="object-contain w-44 md:w-48 3xl:w-96 h-auto transition-all duration-500 ease-in-out transform hover:scale-110 hover:-rotate-2 hover:drop-shadow-2xl cursor-pointer"
                    priority
                  />
                </Link>
                <div
                  className={`text-sm truncate hidden sm:block font-semibold ${isScrolled || isWhiteHeaderPage || isMenuOpen ? "text-gray-800" : "text-(--text-white)"}`}
                >
                  Better Factory Solutions
                </div>
              </div>
            </div>
            <div className="flex flex-row items-center gap-2 xl:gap-8 w-full xl:w-auto justify-end">
              {/* Contact Info */}
              <div className="flex sm:flex-col lg:flex-row items-center gap-3 lg:gap-8">
                {/* Phone */}
                <Link
                  suppressHydrationWarning
                  href={`tel:${info?.phoneNumber || "+91 88662 01010"}`}
                  className="text-(--text-light) hover:text-(--text-brand) duration-300 text-md leading-relaxed "
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-(--secondary-background) flex items-center justify-center">
                      <Phone className="w-3 h-3 text-(--text-white) fill-white" />
                    </div>
                    <span
                      className={`font-semibold lg:text-lg text-sm md:text-base hidden md:block ${isScrolled || isWhiteHeaderPage || isMenuOpen ? "text-gray-800" : "text-white"}`}
                    >
                      {formatPhoneNumber(
                        info?.phoneNumber || "+91 88662 01010",
                      )}
                    </span>
                  </div>
                </Link>
                {/* Mail */}
                <Link
                  href={`mailto:${info?.email || "info@rfinfra.com"}`}
                  onClick={(e) => handleEmailClick(e, info?.email || "info@rfinfra.com")}
                  suppressHydrationWarning
                  className="text-(--text-light) hover:text-(--text-brand) duration-300 text-md leading-relaxed "
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-(--secondary-background) flex items-center justify-center">
                      <Image
                        src="/mail.svg"
                        alt="Mail"
                        width={12}
                        height={10}
                        className="w-3 h-3"
                      />
                    </div>
                    <span
                      className={`font-semibold lg:text-lg text-sm md:text-base hidden md:block ${isScrolled || isWhiteHeaderPage || isMenuOpen ? "text-gray-800" : "text-white"}`}
                    >
                      {info?.email || "info@rfinfra.com"}
                    </span>
                  </div>
                </Link>
              </div>
              {/* Button */}
              <div>
                <Link href="/contact-us" suppressHydrationWarning>
                  <button className="w-20 h-9 md:w-44 md:h-11 rounded-full bg-(--primary-background) text-(--text-white) font-bold text-xs md:text-lg border border-(--border-light) shadow-md hover:bg-[#a02227] transition-all duration-300 hover:scale-105 cursor-pointer flex items-center justify-center gap-2.5">
                    Get Quote
                  </button>
                </Link>
              </div>
            </div>
          </div>
          <div>
            <div className="flex justify-between items-start md:items-center">
              {/* Desktop Menu */}
              <nav className="hidden xl:flex w-full justify-evenly items-center">
                {navLinks.map((link: any, idx) => (
                  <div
                    key={idx}
                    className="relative h-full flex items-center"
                    onMouseEnter={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const windowWidth = window.innerWidth;
                      // Threshold: main dropdown (288px) + potential sub-dropdown (288px) + safety buffer
                      if (rect.left + 600 > windowWidth) {
                        setDropdownSide("left");
                      } else {
                        setDropdownSide("right");
                      }
                      setOpenDropdown(idx);
                      setOpenSubDropdown(null);
                    }}
                    onMouseLeave={() => {
                      setOpenDropdown(null);
                      setOpenSubDropdown(null);
                    }}
                  >
                    {link.disabled ? (
                      <span
                        className={`text-sm 3xl:text-xl whitespace-nowrap flex items-center gap-1 p-1 3xl:p-3 xl: text-gray-400 cursor-not-allowed ${
                          link.active ? "font-bold" : ""
                        }`}
                      >
                        {link.active && (
                          <span className="text-lg leading-none">•</span>
                        )}
                        {link.name}
                        {link.dropdown && (
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-300 ${openDropdown === idx ? "rotate-180" : ""}`}
                          />
                        )}
                      </span>
                    ) : (
                      <Link
                        href={link.href}
                        suppressHydrationWarning
                        className={`text-sm lg:text-lg font-semibold 3xl:text-xl transition-colors hover:text-(--text-brand) whitespace-nowrap flex items-center gap-1 p-1 3xl:p-3 ${link.active ? "text-(--text-brand) font-bold border-b-2 border-(--text-brand)" : isScrolled || isWhiteHeaderPage || isMenuOpen ? "text-gray-800" : "text-white"}`}
                      >
                        {link.active && (
                          <span className="text-lg leading-none">•</span>
                        )}
                        {link.name}
                        {link.dropdown && (
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-300 ${openDropdown === idx ? "rotate-180" : ""}`}
                          />
                        )}
                      </Link>
                    )}
                    {link.dropdown && (
                      <div
                        className={`absolute top-full pt-2 w-72 transition-all duration-300 z-50 ${openDropdown === idx ? "visible opacity-100" : "invisible opacity-0"} ${dropdownSide === "left" ? "right-0" : "left-0"}`}
                      >
                        <div className="bg-white shadow-xl flex flex-col py-2 border border-gray-100/50 rounded-md">
                          {link.dropdown.map((subItem: any, subIdx: number) => {
                            const hasSubItems =
                              subItem.subItems && subItem.subItems.length > 0;
                            const isSubActive = hasSubItems
                              ? subItem.subItems.some(
                                  (item: any) => pathname === item.href,
                                )
                              : pathname === subItem.href;

                            return (
                              <div key={subIdx} className="relative group">
                                {hasSubItems ? (
                                  <div
                                    className={`px-5 py-3 text-sm transition-all duration-300 border-b border-gray-50 last:border-0 flex items-center justify-between cursor-pointer ${
                                      isSubActive
                                        ? "text-(--primary-background) font-bold bg-gray-50"
                                        : "text-(--text-secondary) hover:bg-gray-50 hover:text-(--primary-background)"
                                    }`}
                                  >
                                    <span>{subItem.name}</span>
                                    <ChevronDown
                                      size={14}
                                      className="-rotate-90 transition-transform duration-300"
                                    />
                                  </div>
                                ) : (
                                  <Link
                                    href={subItem.href}
                                    suppressHydrationWarning
                                    onClick={() => setOpenDropdown(null)}
                                    className={`px-5 py-3 text-sm transition-all duration-300 border-b border-gray-50 last:border-0 block text-left ${
                                      isSubActive
                                        ? "text-(--primary-background) font-bold bg-gray-50 pl-7"
                                        : "text-(--text-secondary) hover:bg-gray-50 hover:text-(--primary-background) hover:pl-7"
                                    }`}
                                  >
                                    {subItem.name}
                                  </Link>
                                )}

                                {hasSubItems && (
                                  <div
                                    className={`absolute top-0 w-72 transition-all duration-300 z-50 hidden group-hover:block ${dropdownSide === "left" ? "right-full pr-1" : "left-full pl-1"}`}
                                  >
                                    <div className="bg-white shadow-xl rounded-md flex flex-col py-2 border border-gray-100/50 max-h-[60vh] overflow-y-auto custom-scrollbar">
                                      {subItem.subItems.map(
                                        (
                                          nestedItem: any,
                                          nestedIdx: number,
                                        ) => (
                                          <Link
                                            key={nestedIdx}
                                            href={nestedItem.href}
                                            suppressHydrationWarning
                                            onClick={() => {
                                              setOpenDropdown(null);
                                            }}
                                            className={`px-5 py-3 text-sm transition-all duration-300 border-b border-gray-50 last:border-0 block text-left ${
                                              pathname === nestedItem.href
                                                ? "text-(--primary-background) font-bold bg-gray-50 pl-7"
                                                : "text-(--text-secondary) hover:bg-gray-50 hover:text-(--primary-background) hover:pl-7"
                                            }`}
                                          >
                                            {nestedItem.name}
                                          </Link>
                                        ),
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* Mobile Menu Button */}
              <div className="xl:hidden w-full flex justify-end">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className={`p-2 cursor-pointer ${isScrolled || isWhiteHeaderPage || isMenuOpen ? "text-gray-800" : "text-white"}`}
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>

            {/* Mobile Dropdown */}
            {isMenuOpen && (
              <div className="xl:hidden flex flex-col gap-2 pb-4 max-h-[85vh] overflow-y-auto">
                {navLinks.map((link: any, idx: number) => (
                  <div key={idx} className="flex flex-col">
                    <div className="flex items-center justify-between">
                      {link.disabled ? (
                        <span
                          className={`text-lg font-medium py-2 px-6 rounded text-gray-400 cursor-not-allowed ${link.active ? "text-gray-500" : ""}`}
                        >
                          {link.name}
                        </span>
                      ) : (
                        <Link
                          href={link.href}
                          suppressHydrationWarning
                          onClick={() => setIsMenuOpen(false)}
                          className={`text-lg font-medium py-2 px-6 rounded hover:bg-gray-50 text-(--text-secondary) flex-1 ${link.active ? "text-(--primary-background)" : ""}`}
                        >
                          {link.name}
                        </Link>
                      )}
                      {link.dropdown && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setOpenDropdown(openDropdown === idx ? null : idx);
                          }}
                          className="px-6 py-2 text-gray-600 focus:outline-none"
                        >
                          <ChevronDown
                            size={20}
                            className={`transition-transform duration-300 ${openDropdown === idx ? "rotate-180" : ""}`}
                          />
                        </button>
                      )}
                    </div>
                    {/* Dropdown Items */}
                    {link.dropdown && openDropdown === idx && (
                      <div className="flex flex-col bg-gray-50">
                        {link.dropdown.map((subItem: any, subIdx: number) => {
                          const hasSubItems =
                            subItem.subItems && subItem.subItems.length > 0;
                          const isSubActive = hasSubItems
                            ? subItem.subItems.some(
                                (item: any) => pathname === item.href,
                              )
                            : pathname === subItem.href;

                          return (
                            <div key={subIdx} className="flex flex-col">
                              {hasSubItems ? (
                                <button
                                  onClick={() =>
                                    setOpenSubDropdown(
                                      openSubDropdown === subIdx
                                        ? null
                                        : subIdx,
                                    )
                                  }
                                  className={`pl-12 pr-6 py-3 text-base flex items-center justify-between transition-colors duration-200 w-full text-left ${
                                    isSubActive
                                      ? "text-(--text-brand) font-bold bg-gray-100"
                                      : "text-gray-600 hover:text-(--text-brand)"
                                  }`}
                                >
                                  <span>{subItem.name}</span>
                                  <ChevronDown
                                    size={18}
                                    className={`transition-transform duration-300 ${openSubDropdown === subIdx ? "rotate-180" : ""}`}
                                  />
                                </button>
                              ) : (
                                <Link
                                  href={subItem.href}
                                  suppressHydrationWarning
                                  onClick={() => setIsMenuOpen(false)}
                                  className={`pl-12 pr-6 py-3 text-base transition-colors duration-200 ${
                                    isSubActive
                                      ? "text-(--text-brand) font-bold bg-gray-100"
                                      : "text-gray-600 hover:text-(--text-brand) hover:bg-gray-100"
                                  }`}
                                >
                                  {subItem.name}
                                </Link>
                              )}

                              {hasSubItems && openSubDropdown === subIdx && (
                                <div className="flex flex-col bg-gray-200/30">
                                  {subItem.subItems.map(
                                    (nestedItem: any, nestedIdx: number) => (
                                      <Link
                                        key={nestedIdx}
                                        href={nestedItem.href}
                                        suppressHydrationWarning
                                        onClick={() => setIsMenuOpen(false)}
                                        className={`pl-20 pr-6 py-3 text-sm transition-colors duration-200 ${
                                          pathname === nestedItem.href
                                            ? "text-(--text-brand) font-bold bg-gray-200/50"
                                            : "text-gray-600 hover:text-(--text-brand) hover:bg-gray-200/50"
                                        }`}
                                      >
                                        {nestedItem.name}
                                      </Link>
                                    ),
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
