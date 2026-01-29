"use client";

export default function TrustedPartnerSection() {
    return (
        <section className="relative w-full bg-(--secondary-background) overflow-hidden text-(--text-white)">
            {/* Background Image */}
            <div className="absolute inset-0 z-0 bg-[url('/home/trusted-partner-bg.png')] bg-cover bg-center bg-no-repeat"></div>

            <div className="container mx-auto z-10 relative">
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 z-0 md:w-[480px] md:h-[460px] lg:w-[600px] lg:h-[580px] xl:w-[725px] xl:h-[701px] 2xl:w-[850px] 2xl:h-[820px] bg-[url('/home/Construction.png')] bg-contain bg-center bg-no-repeat"></div>
                <div className="flex flex-col lg:flex-row items-center min-h-[600px]">
                    {/* Left Content */}
                    <div className="w-full px-6 sm:px-12 lg:pl-52 lg:pr-8 py-12 lg:py-24 space-y-8">
                        {/* Heading */}
                        <div className="space-y-4 animate-fadeInUp">
                            {/* Pill Label */}
                            <div className="inline-flex px-4 py-1 bg-[#EFEDED4D] rounded-full">
                                <span className="text-sm font-opensans text-[#EFEDED] tracking-wide">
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
                        <div className="space-y-7 text-[#EFEDED] font-opensans text-lg max-w-2xl animate-fadeInUp delay-200 text-justify">
                            <p>
                                Ridhish Factory Infracon delivers engineered industrial infrastructure for manufacturers, logistics operators, and industrial developers who demand strength, speed, and execution certainty.
                            </p>
                            <p>
                                We specialize in PEB steel buildings, factory sheds, warehouses, and turnkey industrial EPC projects, combining design intelligence with on-ground execution discipline. Every structure we build is planned for machinery loads, workflow efficiency, compliance readiness, and future expansion.
                            </p>
                            <p>
                                From single-unit factories to extensive industrial facilities, we provide reliable construction solutions that perform long after project handover.
                            </p>
                        </div>

                        {/* Button */}
                        <div className="pt-4 animate-fadeInUp delay-300">
                            <button className="relative bg-(--primary-background) border-2 border-(--border-light) px-8 py-4 text-(--text-white) transition-all  shadow-lg flex items-center gap-4">
                                <div className="text-left">
                                    <div className="text-4xl font-bold font-play leading-none">
                                        100%
                                    </div>
                                    <div className="text-lg  font-play uppercase tracking-wider">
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
