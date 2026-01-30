"use client";

export default function TrustedPartnerSection() {
    return (
        <section className="relative w-full bg-(--secondary-background) overflow-hidden text-(--text-white)">
            {/* Background Image */}
            <div className="absolute inset-0 z-0 bg-[url('/home/trusted-partner-bg.png')] bg-cover bg-center bg-no-repeat"></div>

            <div className="container mx-auto z-10 relative px-4 md:px-10">
                <div className="flex flex-col xl:flex-row items-center min-h-[600px] py-12 xl:py-24">
                    {/* Left Content */}
                    <div className="w-full xl:w-4/5 space-y-8">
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
                                <span className="text-[#EFEDED] xl:whitespace-nowrap">Your Trusted Partner in </span>
                                <br />
                                <span className=" text-(--text-brand)">Construction <br className="hidden xl:block" /> Excellence</span>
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

                    {/* Right Side - Stats Grid */}
                    <div className="w-full xl:w-2/5 mt-12 xl:mt-0 flex justify-center">
                        <div className="grid grid-cols-2 gap-4 md:gap-6">
                            {/* Stat Item 1 */}
                            <div className="w-36 h-36 md:w-48 md:h-48 bg-[#EFEDED0D] backdrop-blur-md border border-[#EFEDED33] rounded-2xl flex flex-col items-center justify-center p-4 hover:bg-[#EFEDED1A] transition-all duration-300 group cursor-default">
                                <span className="text-3xl md:text-4xl xl:text-5xl font-bold text-(--text-brand) mb-2 group-hover:scale-110 transition-transform">15+</span>
                                <span className="text-xs md:text-sm uppercase tracking-wider text-center text-[#EFEDED]">Years of Excellence</span>
                            </div>
                            {/* Stat Item 2 */}
                            <div className="w-36 h-36 md:w-48 md:h-48 bg-[#EFEDED0D] backdrop-blur-md border border-[#EFEDED33] rounded-2xl flex flex-col items-center justify-center p-4 hover:bg-[#EFEDED1A] transition-all duration-300 xl:mt-12 group cursor-default">
                                <span className="text-3xl md:text-4xl xl:text-5xl font-bold text-(--text-brand) mb-2 group-hover:scale-110 transition-transform">35+</span>
                                <span className="text-xs md:text-sm uppercase tracking-wider text-center text-[#EFEDED]">Facilities supported</span>
                            </div>
                            {/* Stat Item 3 */}
                            <div className="w-36 h-36 md:w-48 md:h-48 bg-[#EFEDED0D] backdrop-blur-md border border-[#EFEDED33] rounded-2xl flex flex-col items-center justify-center p-4 hover:bg-[#EFEDED1A] transition-all duration-300 xl:-mt-12 group cursor-default">
                                <span className="text-3xl md:text-4xl xl:text-5xl font-bold text-(--text-brand) mb-2 group-hover:scale-110 transition-transform">105+</span>
                                <span className="text-xs md:text-sm uppercase tracking-wider text-center text-[#EFEDED]">Projects carried out</span>
                            </div>
                            {/* Stat Item 4 */}
                            <div className="w-36 h-36 md:w-48 md:h-48 bg-[#EFEDED0D] backdrop-blur-md border border-[#EFEDED33] rounded-2xl flex flex-col items-center justify-center p-4 hover:bg-[#EFEDED1A] transition-all duration-300 group cursor-default">
                                <span className="text-3xl md:text-4xl xl:text-5xl font-bold text-(--text-brand) mb-2 group-hover:scale-110 transition-transform">85+</span>
                                <span className="text-xs md:text-sm uppercase tracking-wider text-center text-[#EFEDED]">Happy Clients</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
