import Image from 'next/image'
import React from 'react'

const page = () => {
    return (
        <div className="flex flex-col items-center justify-start w-full shadow-[25px_30px_100px_#664a3f3f] bg-[var(--bg-primary)]">
            <section
                className="w-full bg-cover bg-center bg-no-repeat relative bg-[url('/capabilities/banner.png')]"
            >
                <div className="absolute inset-0 bg-[linear-gradient(266.21deg,rgba(0,0,0,0)_1.21%,rgba(0,0,0,0.76)_97.59%)]"></div>
                <div className="relative h-[38rem] w-full py-16">
                    <div className="w-full max-w-screen-2xl mx-auto">
                        <div className="flex flex-col gap-4 lg:gap-6">
                            {/* Breadcrumb */}
                            <div className="flex items-center gap-2">
                                <div className="w-20 sm:w-24 md:w-40 h-px bg-[var(--primary-background)] border border-[var(--text-brand)]"></div>
                                <h2 className="text-sm sm:text-base md:text-lg font-bold leading-relaxed text-[var(--text-brand)] -ml-0.5">
                                    KNOWLEDGE HUB
                                </h2>
                            </div>

                            {/* Main Title */}
                            <div className="ml-20 sm:ml-24 md:ml-40">
                                <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight text-[var(--text-white)] mb-4 md:mb-6">
                                    <span className="text-[var(--text-brand)]">Engineering Excellence</span> <span className="text-[var(--text-white)]">at </span><br />
                                    <span className="text-[var(--text-white)]">Every Stage</span>
                                </h1>
                                <p className="text-sm sm:text-base md:text-lg font-normal leading-relaxed text-[var(--bg-quaternary)] max-w-[90%] md:max-w-[50%]">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-14 py-16 md:py-20 lg:py-20">
                <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center">

                    {/* Title and Category Filters */}
                    <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center w-full max-w-[92%]">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] text-text-primary text-center">
                            Integrated Construction Capabilities
                        </h2>
                        <p className="w-full lg:w-[60%] text-center text-sm sm:text-base md:text-lg font-normal leading-relaxed text-text-primary">
                            Our in-house capabilities across the entire construction value chain ensure seamless project execution and consistent quality.
                        </p>
                    </div>
                </div>

                <div className="space-y-10 relative">
                    <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none">
                        <Image
                            src="/capabilities/background.png"
                            alt=""
                            className="w-full h-full object-contain"
                            width={1000}
                            height={1000}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-16 relative">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="bg-white rounded-[20px] p-6 shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow">
                                <div className="w-14 h-14 bg-[var(--bg-brand)] rounded-2xl flex items-center justify-center mb-6 shrink-0">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>

                                {/* Title */}
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                    Design & Engineering
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 mb-6 leading-relaxed">
                                    Our in-house design team uses advanced 3D modeling and structural analysis software to create optimized PEB solutions that meet exact specifications.
                                </p>

                                {/* List */}
                                <ul className="space-y-2 mb-4 text-sm text-gray-600 flex-grow">
                                    <li className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 shrink-0" />
                                        <span>3D BIM Modeling (Tekla, AutoCAD)</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 shrink-0" />
                                        <span>Structural Analysis (STAAD Pro)</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 shrink-0" />
                                        <span>Connection Design & Detailing</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 shrink-0" />
                                        <span>Shop Drawing Preparation</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 shrink-0" />
                                        <span>Load Calculation & Optimization</span>
                                    </li>
                                </ul>

                                {/* Link */}
                                <a href="#" className="inline-flex items-center gap-2 font-bold text-gray-900 hover:text-[var(--text-brand)] transition-colors mt-auto group">
                                    Learn More
                                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div >
    )
}

export default page