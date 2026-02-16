"use client";

import React, { useEffect, useState } from "react";
import { Building2, Warehouse, Factory, Ruler, Hammer } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchContactInfo } from "@/store/Slice/contactInfoSlice";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatPhoneNumber } from "@/utils/utils";

const ServicesAndIndustries = () => {
    const dispatch = useAppDispatch();
    const { contactInfo } = useAppSelector((state) => state.contactInfo);
    const contactData = contactInfo?.[0];

    const [prevEl1, setPrevEl1] = useState<HTMLButtonElement | null>(null);
    const [nextEl1, setNextEl1] = useState<HTMLButtonElement | null>(null);
    const [prevEl2, setPrevEl2] = useState<HTMLButtonElement | null>(null);
    const [nextEl2, setNextEl2] = useState<HTMLButtonElement | null>(null);

    useEffect(() => {
        dispatch(fetchContactInfo());
    }, [dispatch]);

    const services = [
        { icon: <Building2 className="w-6 h-6 text-(--text-white)" />, title: "Pre-Engineered Buildings" },
        { icon: <Warehouse className="w-6 h-6 text-(--text-white)" />, title: "Warehouse PEB Structures" },
        { icon: <Factory className="w-6 h-6 text-(--text-white)" />, title: "Factory & Manufacturing Units" },
        { icon: <Ruler className="w-6 h-6 text-(--text-white)" />, title: "Turnkey Design, Fabrication & Erection" },
    ];

    const industries = [
        {
            icon: <Warehouse className="w-8 h-8 text-(--primary-background)" />,
            title: "Warehousing & Logistics",
            description: "PEB warehouses, logistics parks, distribution centers, and storage facilities."
        },
        {
            icon: <Warehouse className="w-8 h-8 text-(--primary-background)" />,
            title: "Cold Storage",
            description: "Temperature-controlled industrial structures designed for food, pharma, and agri storage."
        },
        {
            icon: <Factory className="w-8 h-8 text-(--primary-background)" />,
            title: "Power Plants",
            description: "Structural steel and PEB buildings for energy, utility, and infrastructure projects."
        },
        {
            icon: <Factory className="w-8 h-8 text-(--primary-background)" />,
            title: "Industrial Manufacturing",
            description: "Factory sheds and industrial buildings for engineering, fabrication, pharma, textile, and food processing units."
        },
    ];

    return (
        <section className="w-full max-w-screen-2xl mx-auto px-4 md:px-12 py-12 font-sans text-(--text-secondary)">
            {/* Services Row */}
            <h2 className="text-center text-3xl font-bold mb-8 font-play">Our Industrial Construction Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center items-center gap-6 mb-16">
                {services.map((service, index) => (
                    <div key={index} className="relative bg-(--bg-primary) border border-(--bg-brand-soft) shadow-sm rounded-lg p-4 flex items-center gap-3 transition-all duration-300 group overflow-hidden isolate before:absolute before:inset-0 before:bg-[#ba2028] before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out before:z-[-1] hover:before:scale-x-100 hover:shadow-[0px_0px_5.9px_-1px_#B5272C] hover:-translate-y-1">
                        <div className="bg-(--primary-background) p-2 rounded shrink-0 group-hover:bg-white transition-colors duration-300">
                            {React.cloneElement(service.icon as React.ReactElement<any>, { className: "w-6 h-6 text-white group-hover:text-[#ba2028] transition-colors duration-300" })}
                        </div>
                        <div className="text-sm font-bold leading-tight text-(--text-secondary) group-hover:text-white transition-colors duration-300">
                            <div className="block">{service.title}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Industry Served Section */}
            <div className="bg-(--bg-quinary) rounded-3xl p-8 lg:p-12 mb-16">
                <h2 className="text-center text-3xl font-bold mb-10 font-play">Industries We Serve</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {industries.map((industry, index) => (
                        <div key={index} className="relative bg-(--bg-primary) rounded-xl p-6 shadow-sm hover:shadow-[0px_0px_5.9px_-1px_#B5272C] transition-all duration-300 group overflow-hidden isolate before:absolute before:inset-0 before:bg-[#ba2028] before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out before:z-[-1] hover:before:scale-x-100">
                            <div className="mb-4 bg-(--bg-brand-soft) p-3 rounded-lg w-fit group-hover:bg-white transition-colors duration-300">
                                {industry.icon}
                            </div>
                            <h3 className="font-bold text-lg mb-3 font-play text-(--text-secondary) group-hover:text-white transition-colors duration-300">{industry.title}</h3>
                            <p className="text-sm text-(--text-muted) leading-relaxed group-hover:text-white transition-colors duration-300">
                                {industry.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Split Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 md:gap-8">
                {/* Visual Proof */}
                <div className="col-span-2 border border-(--border-gray) rounded-2xl p-6 md:p-8">
                    <h3 className="text-2xl font-bold mb-6 font-play">Visual Proof of Execution</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Carousel 1 */}
                        <div className="space-y-2">
                            <div className="aspect-4/3 relative rounded-lg overflow-hidden bg-(--bg-base) group">
                                <Swiper
                                    modules={[Autoplay, Pagination, Navigation]}
                                    spaceBetween={10}
                                    slidesPerView={1}
                                    navigation={{
                                        prevEl: prevEl1,
                                        nextEl: nextEl1,
                                    }}
                                    pagination={{ clickable: true }}
                                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                                    className="w-full h-full"
                                    style={{
                                        '--swiper-pagination-color': '#ba2028',
                                    } as React.CSSProperties}
                                >
                                    <SwiperSlide>
                                        <div className="relative w-full h-full">
                                            <Image
                                                src="/landing-page/image2.png"
                                                alt="Real project - Image 1"
                                                fill
                                                className="object-cover hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="relative w-full h-full">
                                            <Image
                                                src="/landing-page/banner.jpg"
                                                alt="Real project - Image 2"
                                                fill
                                                className="object-cover hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    </SwiperSlide>
                                </Swiper>
                                {/* Custom Arrows for Carousel 1 */}
                                <button ref={setPrevEl1} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                                    <ChevronLeft size={16} />
                                </button>
                                <button ref={setNextEl1} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                            <p className="text-center text-sm font-medium">Real factory shed projects</p>
                        </div>

                        {/* Carousel 2 */}
                        <div className="space-y-2">
                            <div className="aspect-4/3 relative rounded-lg overflow-hidden bg-(--bg-base) group">
                                <Swiper
                                    modules={[Autoplay, Pagination, Navigation]}
                                    spaceBetween={10}
                                    slidesPerView={1}
                                    navigation={{
                                        prevEl: prevEl2,
                                        nextEl: nextEl2,
                                    }}
                                    pagination={{ clickable: true }}
                                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                                    className="w-full h-full"
                                    style={{
                                        '--swiper-pagination-color': '#ba2028',
                                    } as React.CSSProperties}
                                >
                                    <SwiperSlide>
                                        <div className="relative w-full h-full">
                                            <Image
                                                src="/landing-page/image1.jpg"
                                                alt="Manufacturing unit - Image 1"
                                                fill
                                                className="object-cover hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="relative w-full h-full">
                                            <Image
                                                src="/landing-page/image2.png"
                                                alt="Manufacturing unit - Image 2"
                                                fill
                                                className="object-cover hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    </SwiperSlide>
                                </Swiper>
                                {/* Custom Arrows for Carousel 2 */}
                                <button ref={setPrevEl2} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                                    <ChevronLeft size={16} />
                                </button>
                                <button ref={setNextEl2} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                            <p className="text-center text-sm font-medium">Warehouse and manufacturing unit images</p>
                        </div>
                    </div>
                </div>

                {/* Contact Us */}
                <div
                    className="bg-(--bg-primary) border border-(--border-gray) rounded-2xl p-8 flex flex-col justify-center items-center text-center h-full min-h-[400px]"
                    style={{
                        boxShadow: "0px 2px 19.4px 0px #707070 inset"
                    }}
                >
                    <h3 className="text-3xl font-bold mb-8 font-play text-(--text-secondary)">Contact Us</h3>

                    <div className="mb-8 space-y-2">
                        <Link
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                contactData?.address ||
                                "A-28-29, Swastik Ind Park, Kuha Daskroi Ahmedabad, Gujarat - 382433"
                            )}`}
                            target="_blank"
                            suppressHydrationWarning
                            rel="noopener noreferrer"
                        >
                            <h4 className="text-xl font-bold font-play text-(--text-secondary)">RF Infracon Pvt. Ltd.</h4>
                            <p className="text-(--text-muted) hover:text-(--text-brand) max-w-xs mx-auto leading-relaxed">
                                {contactData?.address || "A-28-29, Swastik Ind Park, Kuha Daskroi Ahmedabad, Gujarat - 382433"}
                            </p>
                        </Link>
                    </div>

                    <div className="mb-8 space-y-2">
                        <Link
                            suppressHydrationWarning
                            href={`tel:${contactData?.phoneNumber || "+91 88662 01010"}`}
                        >
                            <h4 className="text-xl font-bold font-play text-(--text-secondary)">Call Us</h4>
                            <p className="text-(--text-muted) hover:text-(--text-brand) duration-300 font-medium">{formatPhoneNumber(contactData?.phoneNumber || "+91 88662 01010")}</p>
                        </Link>
                    </div>

                    <div className="space-y-2">
                        <h4 className="text-xl font-bold font-play text-(--text-secondary)">Email</h4>
                        <Link
                            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactData?.email || "ridhishfactory@gmail.com"}`}
                            target="_blank"
                            suppressHydrationWarning
                            rel="noopener noreferrer"
                            className="text-(--text-muted) hover:text-(--text-brand) duration-300 font-opensans text-md leading-relaxed "
                        >
                            {/* {contactData?.email || "ridhishfactory@gmail.com"} */}
                            {"ridhishfactory@gmail.com"}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesAndIndustries;
