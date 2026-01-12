import React from 'react';

export default function MissionVisionSection() {
    return (
        <section className="w-full bg-[#EFEDED] py-12 sm:py-16 md:py-[4.375rem] px-4 sm:px-6 md:px-8 lg:px-[7.8125rem]">
            <div className="max-w-[90rem] mx-auto">
                <div className="grid grid-cols-1 2xl:grid-cols-2 gap-6 sm:gap-8">
                    {/* Our Mission - White Card with Red Corner Brackets */}
                    <div className="relative bg-white p-6 sm:p-8 lg:p-10 w-full 2xl:w-[38.75rem] h-auto 2xl:h-[12.25rem] shadow-[0px_0px_10.3px_-1px_#00000082] min-w-0">
                        {/* Top Left Corner */}
                        <div className="absolute top-0 left-0 w-[1.1875rem] h-[1.1875rem] border-t-2 border-l-2 border-[#BA2028]"></div>

                        {/* Top Right Corner */}
                        <div className="absolute top-0 right-0 w-[1.1875rem] h-[1.1875rem] border-t-2 border-r-2 border-[#BA2028]"></div>

                        {/* Bottom Left Corner */}
                        <div className="absolute bottom-0 left-0 w-[1.1875rem] h-[1.1875rem] border-b-2 border-l-2 border-[#BA2028]"></div>

                        {/* Bottom Right Corner */}
                        <div className="absolute bottom-0 right-0 w-[1.1875rem] h-[1.1875rem] border-b-2 border-r-2 border-[#BA2028]"></div>

                        <div className="relative z-10">
                            <h2 className="text-xl sm:text-2xl lg:text-2xl font-bold text-[#000000] mb-3">
                                Our Mission
                            </h2>
                            <p className="text-[#333333] leading-relaxed text-sm sm:text-base lg:text-lg">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna.
                            </p>
                        </div>
                    </div>

                    {/* Our Vision - Black Card */}
                    <div className="relative bg-[#000000] p-6 sm:p-8 lg:p-10 w-full 2xl:w-[38.75rem] h-auto 2xl:h-[12.25rem] shadow-[0px_0px_10.3px_-1px_#00000082] min-w-0">
                        {/* Top Left Corner */}
                        <div className="absolute top-0 left-0 w-[1.1875rem] h-[1.1875rem] border-t-2 border-l-2 border-white"></div>

                        {/* Top Right Corner */}
                        <div className="absolute top-0 right-0 w-[1.1875rem] h-[1.1875rem] border-t-2 border-r-2 border-white"></div>

                        {/* Bottom Left Corner */}
                        <div className="absolute bottom-0 left-0 w-[1.1875rem] h-[1.1875rem] border-b-2 border-l-2 border-white"></div>

                        {/* Bottom Right Corner */}
                        <div className="absolute bottom-0 right-0 w-[1.1875rem] h-[1.1875rem] border-b-2 border-r-2 border-white"></div>

                        <div className="relative z-10">
                            <h2 className="text-xl sm:text-2xl lg:text-2xl font-bold text-white mb-3">
                                Our Vision
                            </h2>
                            <p className="text-[#B0AEAE] leading-relaxed text-sm sm:text-base lg:text-lg">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
