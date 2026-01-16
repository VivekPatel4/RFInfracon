"use client";
import Image from "next/image";

export default function TrustedPartnerSection() {
    return (
        <section className="relative w-full bg-(--secondary-background) overflow-hidden text-(--text-white)">
            {/* Background Image */}
            <div className="absolute inset-0 z-0 bg-[url('/home/trusted-partner-bg.png')] bg-cover bg-center bg-no-repeat"></div>
            <div className="absolute right-0 bottom-0 z-0 w-full h-[300px] sm:h-[400px] lg:w-[725px] lg:h-[701px] bg-[url('/home/Construction.png')] bg-contain bg-bottom-right bg-no-repeat"></div>

            <div className="w-full max-w-screen-2xl mx-auto z-10 relative">
                <div className="flex flex-col lg:flex-row items-center min-h-[600px]">
                    {/* Left Content */}
                    <div className="w-full px-6 sm:px-12 lg:pl-52 lg:pr-8 py-12 lg:py-24 space-y-8">
                        {/* Heading */}
                        <div className="space-y-4 animate-fadeInUp">
                            {/* Pill Label */}
                            <div className="inline-flex px-4 py-1 bg-[#EFEDED4D] rounded-full">
                                <span className="text-sm font-play font-normal text-[#EFEDED] tracking-wide">
                                    Who We Are
                                </span>
                            </div>

                            {/* Heading */}
                            <h2 className="text-3xl sm:text-4xl lg:text-3xl xl:text-5xl font-bold font-play leading-tight">
                                <span className="text-[#EFEDED] lg:whitespace-nowrap">Your Trusted Partner in </span>
                                <br />
                                <span className=" text-(--text-brand)">Construction <br className="hidden lg:block" /> Excellence</span>
                            </h2>
                        </div>

                        {/* Description Text */}
                        <div className="space-y-7 text-[#EFEDED] font-play text-lg max-w-2xl animate-fadeInUp delay-200">
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                                facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan
                                tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.
                            </p>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                                facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan
                                tempus vel a urna.
                            </p>
                        </div>

                        {/* Button */}
                        <div className="pt-4 animate-fadeInUp delay-300">
                            <button className="group relative bg-(--primary-background) border-2 border-(--border-light) rounded-lg px-8 py-4 text-(--text-white) transition-all duration-300 hover:bg-[#a01b22] shadow-lg flex items-center gap-4 hover:scale-105">
                                <div className="text-left">
                                    <div className="text-4xl font-bold font-play leading-none">
                                        100%
                                    </div>
                                    <div className="text-lg font-normal font-play uppercase tracking-wider">
                                        Client Satisfaction
                                    </div>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
