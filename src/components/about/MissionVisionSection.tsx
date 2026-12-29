import React from 'react';

export default function MissionVisionSection() {
    return (
        <section className="w-full bg-[#EFEDED] py-12 sm:py-16 md:py-16 px-4 sm:px-6 md:px-8 lg:px-20 xl:px-0">
            <div className="container mx-auto px-4 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
                    {/* Our Mission - White Card with Red Corner Brackets */}
                    <div className="relative bg-(--primary-foreground) p-6 sm:p-8 lg:p-10 w-full shadow-[0px_0px_10.3px_-1px_#00000082] min-w-0">
                        {/* Top Left Corner */}
                        <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-(--border-brand)"></div>

                        {/* Top Right Corner */}
                        <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-(--border-brand)"></div>

                        {/* Bottom Left Corner */}
                        <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-(--border-brand)"></div>

                        {/* Bottom Right Corner */}
                        <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-(--border-brand)"></div>

                        <div className="relative z-10">
                            <h2 className="text-xl sm:text-2xl lg:text-2xl font-bold text-(--text-primary) mb-3">
                                Our Mission
                            </h2>
                            <div className="space-y-3 text-justify text-(--text-secondary) font-opensans leading-relaxed text-sm sm:text-base lg:text-lg">
                                <p>
                                    Our mission is to deliver safe, reliable, and future-ready industrial infrastructure by combining engineering expertise, quality fabrication, and disciplined project execution.
                                </p>
                                <p>
                                    We aim to help businesses create facilities that improve operational efficiency and support sustainable growth.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Our Vision - Black Card */}
                    <div className="relative bg-(--text-primary) p-6 sm:p-8 lg:p-10 w-full shadow-[0px_0px_10.3px_-1px_#00000082] min-w-0">
                        {/* Top Left Corner */}
                        <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-(--border-light)"></div>

                        {/* Top Right Corner */}
                        <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-(--border-light)"></div>

                        {/* Bottom Left Corner */}
                        <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-(--border-light)"></div>

                        {/* Bottom Right Corner */}
                        <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-(--border-light)"></div>

                        <div className="relative z-10">
                            <h2 className="text-xl sm:text-2xl lg:text-2xl font-bold text-(--text-white) mb-3">
                                Our Vision
                            </h2>
                            <div className="space-y-3 text-justify text-[#B0AEAE] font-opensans leading-relaxed text-sm sm:text-base lg:text-lg">
                                <p>
                                    Our vision is to become one of Gujarat’s trusted industrial infrastructure partners by setting benchmarks in PEB manufacturing, turnkey industrial EPC solutions, structural excellence, and customer-focused execution.
                                </p>
                                <p>
                                    We continuously work towards creating industrial solutions that provide long-term value for businesses.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
