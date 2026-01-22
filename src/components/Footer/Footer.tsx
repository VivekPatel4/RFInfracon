"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { faFacebook, faYoutube, faSquareLinkedin, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { MdLocationOn, MdPhoneInTalk } from "react-icons/md";
import { useAppSelector } from "@/store/hooks";

const Footer = () => {
  const { contactInfo } = useAppSelector((state) => state.contactInfo);

  const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

  return (
    <footer className={`relative w-full`}>
      {/* Newsletter Section - Overlapping Box */}
      {/* <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-[955px] z-20">
        <div className="bg-(--bg-brand-alt) rounded-[50px] px-6 lg:px-12 xl:px-24 py-8 lg:py-[28px] flex flex-col items-start gap-2.5 shadow-xl relative overflow-hidden h-auto min-h-[219px] justify-center">
          <div className="w-full flex flex-col gap-1 text-left">
            <h2 className="text-2xl md:text-4xl font-bold text-(--text-white) font-play">
              Subscribe to Newsletter
            </h2>
            <p className="text-(--text-white) text-sm md:text-lg font-play max-w-[425px]">
              Subscribe to our newsletter to receive latest updates.
            </p>
          </div>

          <div className="w-full">
            <div className="flex w-full h-12 lg:h-12">
              <input
                type="email"
                placeholder="Enter email address"
                className="flex-1 px-6 h-full text-gray-700 outline-none border-none placeholder:text-gray-500 font-play rounded-l-md bg-(--primary-foreground) transition-all focus:ring-2 focus:ring-[#BA2028]"
              />
              <button className="bg-(--secondary-background) hover:bg-black text-(--text-white) px-8 h-full font-medium transition-all font-play rounded-r-md hover:scale-105 active:scale-95 duration-300">
                Join
              </button>
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Footer Content */}
      <div className="w-full relative">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/footer/Footer.png"
            alt="Footer Background"
            fill
            className="object-cover"
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-(--secondary-background) opacity-10 z-0"></div>

        <div className="px-6 pb-9 pt-16 md:px-16 lg:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Column 1: Brand Info (4 cols) */}
            <div className="lg:col-span-4 space-y-6 text-center lg:text-left">
              <Link href="/" suppressHydrationWarning className="inline-block relative w-60 h-20 lg:w-92 lg:h-28 max-w-full lg:mx-0">
                {/* Using a placeholder for logo path if actual logo path is different, user listed 'logo.png' in public */}
                <Image
                  src="/footer/logo.svg"
                  alt="RF Infracon"
                  fill
                  className="object-contain"
                />
              </Link>
              <p className="max-w-2xl mx-auto text-(--text-white) md:text-base text-lg leading-relaxed font-opensans">
                At Ridhish Factory Infracon, we are committed to transforming
                visions into reality by providing world-class PEB Structures and
                Turnkey projects. With a legacy of trust and innovation, we
                specialize in delivering projects that redefine industry
                standards.
              </p>
              <div className="flex gap-4 pt-2 justify-center lg:justify-start">
                {[
                  { icon: faFacebook, label: 'Facebook' },
                  { icon: faYoutube, label: 'Youtube' },
                  { icon: faSquareLinkedin, label: 'Linkedin' },
                  { icon: faInstagram, label: 'Instagram' }
                ].map((item, i) => (
                  <Link
                    key={i}
                    href="#"
                    suppressHydrationWarning
                    aria-label={item.label}
                    className="w-10 h-10 bg-(--primary-foreground) rounded-full flex items-center justify-center hover:bg-(--primary-background) transition-all duration-300 group hover:scale-110 hover:-translate-y-1"
                  >
                    <FontAwesomeIcon icon={item.icon} className="w-5 h-5 text-(--text-secondary) group-hover:text-(--text-white) transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 2: Quick Links (2 cols) */}
            <div className="lg:col-span-2 space-y-6 text-center lg:text-left">
              <h3 className="text-(--text-white) text-lg font-bold font-play">
                Quick Link
              </h3>
              <ul className="space-y-3">
                {[
                  { name: "Home", href: "/" },
                  { name: "About Us", href: "/about-us" },
                  { name: "Projects", href: "/projects" },
                  { name: "Services", href: "/services" },
                  { name: "Products", href: "/products" },
                  { name: "Industries Served", href: "/industrial-served" },
                  { name: "Capabilities", href: "/capabilities" },
                  { name: "Service Locations", href: "/service-locations" },
                  { name: "Blog", href: "/blog" },
                  { name: "Contact Us", href: "/contact-us" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      suppressHydrationWarning
                      className="text-(--text-light) hover:text-(--text-brand) text-md font-play transition-all duration-300 hover:translate-x-2 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Our Services (3 cols) */}
            <div className="lg:col-span-3 space-y-6 text-center lg:text-left">
              <h3 className="text-(--text-white) text-lg font-bold font-play">
                Our Services
              </h3>
              <ul className="space-y-3">
                {[
                  "PEB Steel Buildings",
                  "Industrial Shed Construction",
                  "Warehouse Construction",
                  "Turnkey Industrial EPC Projects",
                  "Civil Construction & RCC Works",
                  "Structural Steel Fabrication",
                  "Precast Boundary Walls",
                  "Prefab Building Solutions",
                ].map((service) => (
                  <li key={service}>
                    <Link
                      href="#"
                      suppressHydrationWarning
                      className="text-(--text-light) hover:text-(--text-brand) text-md font-play transition-all duration-300 hover:translate-x-2 inline-block"
                    >
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact (3 cols) */}
            <div className="lg:col-span-3 space-y-6 text-center lg:text-left">
              <h3 className="text-(--text-white) text-lg font-bold font-play">
                Contact
              </h3>
              <div className="space-y-5">
                <div className="flex gap-3 justify-center lg:justify-start">
                  <div className="mt-1 shrink-0">
                    <MdLocationOn className="w-6 h-6 text-(--text-light)" />
                  </div>
                  <Link
                    href={info?.mapLink || "#"}
                    target="_blank"
                    suppressHydrationWarning
                    rel="noopener noreferrer"
                    className="text-(--text-light) hover:text-(--text-brand) duration-300 font-opensans text-md leading-relaxed"
                  >
                    {info?.address || "A-28-29, Swastik Ind Park, Village: Kuha, Kuha Dascroi Ahmedabad, Gujarat - 382433"}
                  </Link>
                </div>
                <div className="flex gap-3 items-center justify-center lg:justify-start">
                  <div className="shrink-0">
                    <Mail className="w-6 h-6 text-(--text-light)" />
                  </div>
                  <Link
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${info?.email || "ridhishfactory@gmail.com"}`}
                    target="_blank"
                    suppressHydrationWarning
                    rel="noopener noreferrer"
                    className="text-(--text-light) hover:text-(--text-brand) duration-300 font-opensans text-md leading-relaxed "
                  >
                    {info?.email || "ridhishfactory@gmail.com"}
                  </Link>
                </div>
                <div className="flex gap-3 items-center justify-center lg:justify-start">
                  <div className="shrink-0">
                    <MdPhoneInTalk className="w-6 h-6 text-(--text-light)" />
                  </div>
                  <Link
                    suppressHydrationWarning
                    href={`tel:${info?.phoneNumber || "+91 88662 01010"}`}
                    className="text-(--text-light) hover:text-(--text-brand) duration-300 font-opensans text-md leading-relaxed "
                  >
                    {info?.phoneNumber || "+91 88662 01010"}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Utility Links */}
          <div className="mt-11 flex justify-end gap-6 pt-6">
            <Link
              href="#"
              suppressHydrationWarning
              className="text-(--text-white) duration-300 text-md hover:text-(--text-brand) font-play"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              suppressHydrationWarning
              className="text-(--text-white) duration-300 text-md hover:text-(--text-brand) font-play"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="w-full bg-(--primary-background) py-4 text-center">
        <p suppressHydrationWarning className="text-(--text-white) text-lg font-medium font-play">
          Copyright © {new Date().getFullYear()} Ridhish Factory
        </p>
      </div>
    </footer >
  );
};

export default Footer;
