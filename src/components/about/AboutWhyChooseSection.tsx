import React from 'react';
import Link from 'next/link';
import Button from '../ui/Button';
import { IoIosArrowRoundForward } from 'react-icons/io';

export default function AboutWhyChooseSection() {
    const whyChooseCards = [
        {
            title: "Single-Point Industrial Project Execution",
            paragraphs: [
                "Industrial projects often involve multiple agencies for civil work, fabrication, and installation. RF Infra provides integrated execution support, helping clients reduce coordination challenges and maintain better project control.",
                "Our engineering-driven approach ensures that the final structure supports actual business operations."
            ]
        },
        {
            title: "Complete Project Execution",
            paragraphs: [
                "From planning and design to fabrication, erection, and coordination, we provide a streamlined execution approach for industrial projects.",
                "This reduces dependency on multiple contractors and helps maintain better control over timelines and quality."
            ]
        },
        {
            title: "Quality-Controlled Fabrication",
            paragraphs: [
                "Accurate fabrication is essential for reliable industrial structures.",
                "Our focus on engineering precision and fabrication quality helps ensure that PEB buildings, steel structures, and industrial sheds deliver consistent performance throughout their operational life."
            ]
        }
    ];

    return (
        <section className="w-full bg-(--primary-foreground) py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-20 xl:px-0 relative">
            <div className="container mx-auto px-4 md:px-10 space-y-10 sm:space-y-14">
                <hr className="border-(--border-gray)" />
                
                {/* Section 1: Why Industries Choose Ridhish Factory Infracon */}
                <div className="space-y-6 sm:space-y-8">
                    <div className="space-y-4 sm:space-y-6">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-primary)">
                            Why Industries Choose <span className="text-(--text-brand)">Ridhish Factory Infracon</span>
                        </h2>
                        <div className="space-y-3 sm:space-y-4">
                            <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                                Industrial construction projects involve significant investment, planning, and operational impact. Choosing the right partner plays an important role in project success.
                            </p>
                            <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                                At Ridhish Factory Infracon, we focus on delivering solutions based on engineering requirements, practical industrial needs, and long-term performance.
                            </p>
                        </div>
                    </div>

                    {/* 3 Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-2">
                        {whyChooseCards.map((card, index) => (
                            <div
                                key={index}
                                className="border border-(--border-gray) hover:border-(--border-brand) rounded-2xl p-6 sm:p-8 bg-[#FAFAFA] transition-all duration-300 space-y-3 shadow-xs hover:shadow-md flex flex-col justify-start"
                            >
                                <h3 className="text-lg sm:text-xl font-bold text-(--text-primary) leading-snug">
                                    {card.title}
                                </h3>
                                <div className="space-y-2.5 text-(--text-secondary) font-opensans text-sm sm:text-base leading-relaxed text-justify">
                                    {card.paragraphs.map((para, pIdx) => (
                                        <p key={pIdx}>{para}</p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA Button */}
                <div className="flex justify-center">
                    <Link suppressHydrationWarning href="/contact-us">
                        <Button
                            text="Get a Free Quote"
                            text_font_size="text-lg lg:text-2xl"
                            text_color="text-white"
                            border_border_radius="rounded-md"
                            border_border="none"
                            className="px-6 py-3 lg:px-8 lg:py-3 bg-(--primary-background) text-white hover:bg-(--primary-dark) transition-transform hover:scale-105 duration-300 shadow-md hover:shadow-lg cursor-pointer"
                            endIcon={<IoIosArrowRoundForward className="text-white text-2xl" />}
                        />
                    </Link>
                </div>

                {/* Section 2: Industrial Construction Partner Across Gujarat */}
                <div className="space-y-4 sm:space-y-6">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-primary)">
                        Industrial Construction Partner <span className="text-(--text-brand)">Across Gujarat</span>
                    </h2>
                    <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                        From Ahmedabad industrial areas to major manufacturing hubs like Sanand, Changodar, Dahej, Vapi, Vadodara, Rajkot, and Mehsana, RF Infra supports businesses with PEB buildings, industrial sheds, warehouses, and turnkey construction solutions.
                    </p>
                </div>

            </div>
        </section>
    );
}
