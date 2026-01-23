"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
    return (
        <section className="relative w-full min-h-screen bg-[url('/landing-page/banner.jpg')] bg-cover bg-center flex flex-col justify-center p-8 text-(--text-white) overflow-hidden isolate">
            {/* Dark Gradient Overlay */}
            <div
                className="absolute inset-0 -z-10 opacity-90"
                style={{
                    background: 'linear-gradient(121.87deg, #000000 16.23%, #000000 44%, #492626 69.2%, #BA2028 94.72%)'
                }}
            ></div>

            {/* Grid Overlay */}
            <div
                className="absolute inset-0 -z-10 pointer-events-none bg-size-[50px_50px]"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
          `
                }}
            ></div>

            {/* Navigation / Logo Area */}
            <nav className="w-full flex items-center">
                <Link suppressHydrationWarning href="/">
                    <Image
                        src="/landing-page/white-logo.png"
                        alt="RF Infracon Logo"
                        width={300}
                        height={50}
                        className="object-cover"
                        priority
                    />
                </Link>
            </nav>

            <div className="flex justify-between items-center max-w-7xl w-full mx-auto gap-16 max-lg:flex-col max-lg:text-center max-lg:gap-12">
                {/* Left Content */}
                <div className="flex-1 max-lg:flex-none">
                    <h1 className="font-play text-[4rem] leading-[1.1] font-bold uppercase mb-6 max-lg:text-[3rem] max-sm:text-[2.5rem]">
                        <span className="text-(--text-white) block">PEB Structure</span>
                        <span className="text-(--text-brand) block">Factory</span>
                        <span className="text-(--text-brand) block">Infracon</span>
                    </h1>
                    <p className="font-opensans text-(--text-light) text-lg leading-relaxed max-w-2xl mb-10">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.
                        Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna.
                    </p>
                    <div className="flex gap-4 max-lg:justify-center">
                        <button className="px-8 py-3 text-base font-opensans font-semibold rounded uppercase border-2 border-(--button-bg-primary) bg-(--button-bg-primary) text-(--button-text-primary) transition-all hover:bg-[#d32f2f] hover:border-[#d32f2f] cursor-pointer">
                            Get Free Quote
                        </button>
                        <button className="px-10 py-3 text-base font-opensans font-semibold rounded uppercase border-2 border-white bg-transparent text-(--text-white) transition-all cursor-pointer">
                            Call Now
                        </button>
                    </div>
                </div>

                {/* Right Content - Form */}
                <div className="flex-none w-full max-w-[450px] z-10 max-lg:max-w-[500px]">
                    <div className="bg-(--bg-primary) p-10 rounded-xl shadow-2xl max-sm:p-6">
                        <h2 className="text-(--text-secondary) font-play text-2xl font-bold mb-6">Request a Project Quote</h2>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div className="mb-4">
                                <input
                                    type="text"
                                    placeholder="Name"
                                    className="w-full p-3 border border-(--border-gray) rounded font-opensans text-(--text-secondary) transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                                />
                            </div>
                            <div className="mb-4">
                                <input
                                    type="tel"
                                    placeholder="Phone No."
                                    className="w-full p-3 border border-(--border-gray) rounded font-opensans text-(--text-secondary) transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                                />
                            </div>
                            <div className="mb-4">
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="w-full p-3 border border-(--border-gray) rounded font-opensans text-(--text-secondary) transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                                />
                            </div>
                            <div className="mb-4">
                                <textarea
                                    placeholder="Your Requirement"
                                    className="w-full p-3 border border-(--border-gray) rounded font-opensans text-(--text-secondary) transition-colors focus:outline-none focus:border-(--button-bg-primary) resize-y"
                                    rows={3}
                                ></textarea>
                            </div>
                            <button type="submit" className="w-full p-3.5 bg-(--button-bg-primary) text-(--button-text-primary) border-none rounded text-base font-bold uppercase cursor-pointer transition-colors hover:bg-[#d32f2f] mt-2">
                                Get Detailed Estimate
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
