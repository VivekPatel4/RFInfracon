"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Clock } from "lucide-react";
import {
  faFacebook,
  faYoutube,
  faSquareLinkedin,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { MdLocationOn, MdPhoneInTalk } from "react-icons/md";
import { useAppSelector } from "@/store/hooks";
import { usePathname } from "next/navigation";
import { serviceData } from "@/Constant/Data";
import { formatPhoneNumber, getGoogleMapsLink, handleEmailClick } from "@/utils/utils";
import { RiInstagramFill } from "react-icons/ri";

const Footer = () => {
  const { contactInfo } = useAppSelector((state) => state.contactInfo);

  const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

  const pathname = usePathname();

  const handleSamePageScroll = (e: React.MouseEvent, href: string) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (pathname === href) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className={`relative w-full`}>
      <div className="w-full relative">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/footer/footer1.png"
            alt="Footer Background"
            fill
            className="object-cover"
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-(--secondary-background) opacity-10 z-0"></div>

        <div className="px-6 pb-9 pt-16 md:px-16 lg:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-12 gap-10 lg:gap-16">
            <div className="xl:col-span-4 space-y-6 text-center lg:text-left">
              <Link
                href="/"
                suppressHydrationWarning
                className="inline-block relative w-60 h-20 lg:w-92 lg:h-28 max-w-full lg:mx-0"
              >
                {/* Using a placeholder for logo path if actual logo path is different, user listed 'logo.png' in public */}
                <Image
                  unoptimized
                  src="/footer/logo.svg"
                  alt="RF Infracon"
                  fill
                  className="object-contain"
                />
              </Link>
              <p className="max-w-2xl mx-auto text-justify text-(--text-white) md:text-base text-lg leading-relaxed font-opensans">
                Ridhish Factory Infracon is a professionally controlled business
                infrastructure organisation delivering better manufacturing unit
                answers through engineered PEB structures, industrial
                production, and turnkey execution.
              </p>
              <div className="flex gap-4 pt-2 justify-center lg:justify-start">
                {[
                  {
                    icon: faFacebook,
                    label: "Facebook",
                    Link: "https://www.facebook.com/rfinfracon",
                  },
                  {
                    icon: faYoutube,
                    label: "Youtube",
                    Link: "https://www.youtube.com/@PEBFactoryGuru",
                  },
                  {
                    icon: faSquareLinkedin,
                    label: "Linkedin",
                    // Link: "https://www.linkedin.com/in/rf-infra-pvt-ltd-688099350/",
                    Link: "https://www.linkedin.com/company/rfinfracon/",
                  },
                  {
                    icon: RiInstagramFill,
                    label: "Instagram",
                    Link: "https://www.instagram.com/rfinfracon/",
                  },
                ].map((item, i) => (
                  <Link
                    key={i}
                    href={item.Link}
                    target="_blank"
                    suppressHydrationWarning
                    aria-label={item.label}
                    className="w-10 h-10 bg-(--primary-foreground) rounded-full flex items-center justify-center hover:bg-(--primary-background) transition-all duration-300 group hover:scale-110 hover:-translate-y-1"
                  >
                    {typeof item.icon === "function" ? (
                      <item.icon className="text-(--text-secondary) group-hover:text-(--text-white) transition-colors w-6 h-6" />
                    ) : (
                      // @ts-ignore
                      <FontAwesomeIcon
                        icon={item.icon}
                        size={"xl"}
                        className="text-(--text-secondary) group-hover:text-(--text-white) transition-colors"
                      />
                    )}
                  </Link>
                ))}
              </div>
            </div>
            <div className="xl:col-span-2 space-y-6 text-center lg:text-left">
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
                  { name: "Industries Served", href: "/industries-served" },
                  { name: "Capabilities", href: "/capabilities" },
                  // { name: "Service Location", href: "/service-location" },
                  { name: "Blog", href: "/blogs" },
                  { name: "Contact Us", href: "/contact-us" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      suppressHydrationWarning
                      onClick={(e) => handleSamePageScroll(e, link.href)}
                      className="text-(--text-light) hover:text-(--text-brand) text-md font-play transition-all duration-300 hover:translate-x-2 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="xl:col-span-3 space-y-6 text-center lg:text-left">
              <h3 className="text-(--text-white) text-lg font-bold font-play">
                Our Services
              </h3>
              <ul className="space-y-3">
                {serviceData.map((service: any, index) => (
                  <li key={index}>
                    <Link
                      href={`/services/${service.slug}`}
                      suppressHydrationWarning
                      onClick={(e) =>
                        handleSamePageScroll(e, `/services/${service.slug}`)
                      }
                      className="text-(--text-light) hover:text-(--text-brand) text-md font-play transition-all duration-300 hover:translate-x-2 inline-block"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="xl:col-span-3 space-y-6 text-center lg:text-left">
              <h3 className="text-(--text-white) text-lg font-bold font-play">
                Contact
              </h3>
              <div className="space-y-5">
                {/* Corporate Office */}
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-wider text-(--text-brand) font-semibold block">Corporate Office</span>
                  <div className="flex gap-3 justify-center lg:justify-start group">
                    <div className="mt-1 shrink-0">
                      <MdLocationOn className="w-5 h-5 text-(--text-light) group-hover:text-(--text-brand) transition-colors duration-300" />
                    </div>
                    <Link
                      href={getGoogleMapsLink(
                        info?.mapLink,
                        info?.address ||
                          "A-28-29, Swastik Ind Park, Kuha, Kuha Daskroi, Ahmedabad, Gujarat - 382433"
                      )}
                      target="_blank"
                      suppressHydrationWarning
                      rel="noopener noreferrer"
                      className="text-(--text-light) hover:text-(--text-brand) group-hover:text-(--text-brand) duration-300 font-opensans text-sm leading-relaxed"
                    >
                      {info?.address ||
                        "A-28-29, Swastik Ind Park, Kuha, Kuha Daskroi, Ahmedabad, Gujarat - 382433"}
                    </Link>
                  </div>
                </div>

                {/* Manufacturing Plant */}
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-wider text-(--text-brand) font-semibold block">Manufacturing Plant</span>
                  <div className="flex gap-3 justify-center lg:justify-start group">
                    <div className="mt-1 shrink-0">
                      <MdLocationOn className="w-5 h-5 text-(--text-light) group-hover:text-(--text-brand) transition-colors duration-300" />
                    </div>
                    <Link
                      href={getGoogleMapsLink(
                        info?.manufacturingMapLink,
                        info?.manufacturingAddress ||
                          "Survey No. 1021, Gunja–Ralisna Road, Gunja, Visnagar, Mehsana, Gujarat – 384315"
                      )}
                      target="_blank"
                      suppressHydrationWarning
                      rel="noopener noreferrer"
                      className="text-(--text-light) hover:text-(--text-brand) group-hover:text-(--text-brand) duration-300 font-opensans text-sm leading-relaxed"
                    >
                      {info?.manufacturingAddress ||
                        "Survey No. 1021, Gunja–Ralisna Road, Gunja, Visnagar, Mehsana, Gujarat – 384315"}
                    </Link>
                  </div>
                </div>
                <div className="flex gap-3 items-center justify-center lg:justify-start group">
                  <div className="shrink-0">
                    <Mail className="w-6 h-6 text-(--text-light) group-hover:text-(--text-brand) transition-colors duration-300" />
                  </div>
                  <Link
                    href={`mailto:${info?.email || "info@rfinfra.com"}`}
                    onClick={(e) => handleEmailClick(e, info?.email || "info@rfinfra.com")}
                    suppressHydrationWarning
                    className="text-(--text-light) hover:text-(--text-brand) group-hover:text-(--text-brand) duration-300 font-opensans text-md leading-relaxed "
                  >
                    {info?.email || "info@rfinfra.com"}
                  </Link>
                </div>
                <div className="flex gap-3 items-center justify-center lg:justify-start group">
                  <div className="shrink-0">
                    <MdPhoneInTalk className="w-6 h-6 text-(--text-light) group-hover:text-(--text-brand) transition-colors duration-300" />
                  </div>
                  <Link
                    suppressHydrationWarning
                    href={`tel:${info?.phoneNumber || "+91 88662 01010"}`}
                    className="text-(--text-light) hover:text-(--text-brand) group-hover:text-(--text-brand) duration-300 font-opensans text-md leading-relaxed "
                  >
                    {formatPhoneNumber(info?.phoneNumber || "+91 88662 01010")}
                  </Link>
                </div>

                {/* Operating Hours */}
                <div className="flex gap-3 items-center justify-center lg:justify-start group pt-1">
                  <div className="shrink-0">
                    <Clock className="w-6 h-6 text-(--text-light) group-hover:text-(--text-brand) transition-colors duration-300" />
                  </div>
                  <span className="text-(--text-light) group-hover:text-(--text-brand) duration-300 font-opensans text-md leading-relaxed">
                    Mon - Sat: 09:00 AM - 06:00 PM
                  </span>
                </div>

                {/* Google Map Embed */}
                {/* <div className="mt-5 w-full h-36 rounded-lg overflow-hidden relative border border-(--bg-brand-soft) shadow-md hover:shadow-[0px_0px_5.9px_-1px_#B5272C] transition-all duration-300">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.7431201539665!2d72.7644919760377!3d23.018861279181188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e7d5df2f0cb79%3A0xe54d3dfbb7079051!2sSwastik%20Industrial%20Park!5e0!3m2!1sen!2sin!4v1716124500000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="RF Infracon Location Map"
                  ></iframe>
                </div> */}
              </div>

              {/* Newsletter Section */}
              <div className="mt-10">
                <h3 className="text-(--text-white) text-lg font-bold font-play mb-3">
                  Subscribe to Newsletter
                </h3>
                <p className="text-[#B0AEAE] text-sm font-opensans mb-4 leading-relaxed">
                  Subscribe to our newsletter to receive latest updates.
                </p>
                <div className="flex w-full h-10">
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="flex-1 px-4 h-full text-gray-700 text-sm outline-none border-none placeholder:text-gray-500 font-opensans rounded-l-md bg-(--primary-foreground) transition-all focus:ring-2 focus:ring-(--text-brand)"
                  />
                  <button className="bg-(--primary-background) hover:bg-(--primary-dark) text-(--text-white) px-6 h-full text-sm font-medium transition-all font-play rounded-r-md duration-300">
                    Join
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Utility Links */}
          <div className="mt-6 flex justify-center md:justify-end gap-6">
            <Link
              href="/privacy-policy"
              suppressHydrationWarning
              className="text-(--text-white) duration-300 text-md hover:text-(--text-brand) font-play"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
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
        <p
          suppressHydrationWarning
          className="text-(--text-white) text-lg font-medium font-play"
        >
          © {new Date().getFullYear()} Ridhish Factory Infracon Pvt. Ltd.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
