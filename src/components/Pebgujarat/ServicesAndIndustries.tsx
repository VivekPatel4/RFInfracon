"use client";

import React, { useEffect } from "react";
import { Building2, Warehouse, Factory, Ruler, Hammer } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchContactInfo } from "@/store/Slice/contactInfoSlice";

const ServicesAndIndustries = () => {
    const dispatch = useAppDispatch();
    const { contactInfo } = useAppSelector((state) => state.contactInfo);
    const contactData = contactInfo?.[0];

    useEffect(() => {
        dispatch(fetchContactInfo());
    }, [dispatch]);

    const services = [
        { icon: <Building2 className="w-6 h-6 text-(--text-white)" />, title: "Pre-Engineer", subtitle: "Buildings" },
        { icon: <Warehouse className="w-6 h-6 text-(--text-white)" />, title: "Warehouse PEB", subtitle: "Structures" },
        { icon: <Factory className="w-6 h-6 text-(--text-white)" />, title: "Factory &", subtitle: "Manufacturing Units" },
        { icon: <Ruler className="w-6 h-6 text-(--text-white)" />, title: "Turnkey Design", subtitle: "" },
        { icon: <Hammer className="w-6 h-6 text-(--text-white)" />, title: "Fabrication &", subtitle: "Erection" },
    ];

    const industries = [
        {
            icon: <Warehouse className="w-8 h-8 text-(--primary-background)" />,
            title: "Warehouses & Logistics",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing."
        },
        {
            icon: <Warehouse className="w-8 h-8 text-(--primary-background)" />,
            title: "Cold Storage",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing."
        },
        {
            icon: <Factory className="w-8 h-8 text-(--primary-background)" />,
            title: "Power Plants",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing."
        },
        {
            icon: <Factory className="w-8 h-8 text-(--primary-background)" />,
            title: "Industrial Manufacturing",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti consectetur adipiscing."
        },
    ];

    return (
        <section className="w-full max-w-screen-2xl mx-auto px-4 md:px-12 py-12 font-sans text-(--text-secondary)">
            {/* Services Row */}
            <h2 className="text-center text-3xl font-bold mb-8 font-play">Services</h2>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
                {services.map((service, index) => (
                    <div key={index} className="relative bg-(--bg-primary) border border-(--bg-brand-soft) shadow-sm rounded-lg p-4 flex items-center gap-3 transition-all duration-300 group overflow-hidden isolate before:absolute before:inset-0 before:bg-[#ba2028] before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out before:z-[-1] hover:before:scale-x-100 hover:shadow-[0px_0px_5.9px_-1px_#B5272C] hover:-translate-y-1">
                        <div className="bg-(--primary-background) p-2 rounded shrink-0 group-hover:bg-white transition-colors duration-300">
                            {React.cloneElement(service.icon as React.ReactElement<any>, { className: "w-6 h-6 text-white group-hover:text-[#ba2028] transition-colors duration-300" })}
                        </div>
                        <div className="text-sm font-bold leading-tight text-(--text-secondary) group-hover:text-white transition-colors duration-300">
                            <div className="block">{service.title}</div>
                            {service.subtitle && <div className="block">{service.subtitle}</div>}
                        </div>
                    </div>
                ))}
            </div>

            {/* Industry Served Section */}
            <div className="bg-(--bg-quinary) rounded-3xl p-8 lg:p-12 mb-16">
                <h2 className="text-center text-3xl font-bold mb-10 font-play">Industry Served</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {industries.map((industry, index) => (
                        <div key={index} className="bg-(--bg-primary) rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                            <div className="mb-4 bg-(--bg-brand-soft) p-3 rounded-lg w-fit">
                                {industry.icon}
                            </div>
                            <h3 className="font-bold text-lg mb-3 font-play">{industry.title}</h3>
                            <p className="text-sm text-(--text-muted) leading-relaxed">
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
                    <h3 className="text-2xl font-bold mb-6 font-play">Visual Proof</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <div className="aspect-4/3 relative rounded-lg overflow-hidden bg-(--bg-base)">
                                <Image
                                    src="/landing-page/image2.png"
                                    alt="Real project"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <p className="text-center text-sm font-medium">Real project photos</p>
                        </div>
                        <div className="space-y-2">
                            <div className="aspect-4/3 relative rounded-lg overflow-hidden bg-(--bg-base)">
                                <Image
                                    src="/landing-page/image1.jpg"
                                    alt="Manufacturing unit"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <p className="text-center text-sm font-medium">Manufacturing unit images</p>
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
                            href={contactData?.mapLink || "#"}
                            target="_blank"
                            suppressHydrationWarning
                            rel="noopener noreferrer"
                        >
                            <h4 className="text-xl font-bold font-play text-(--text-secondary)">RF Infracon Pvt. Ltd.</h4>
                            <p className="text-(--text-muted) hover:text-(--text-brand) max-w-xs mx-auto leading-relaxed">
                                {contactData?.address || "A-28-29, Swastik Ind Park, Kuha Dascroi Ahmedabad, Gujarat - 382433"}
                            </p>
                        </Link>
                    </div>

                    <div className="mb-8 space-y-2">
                        <Link
                            suppressHydrationWarning
                            href={`tel:${contactData?.phoneNumber || "+91 88662 01010"}`}
                        >
                            <h4 className="text-xl font-bold font-play text-(--text-secondary)">Call Us</h4>
                            <p className="text-(--text-muted) hover:text-(--text-brand) duration-300 font-medium">{contactData?.phoneNumber || "+91 88662 01010"}</p>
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
                            {contactData?.email || "ridhishfactory@gmail.com"}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesAndIndustries;
