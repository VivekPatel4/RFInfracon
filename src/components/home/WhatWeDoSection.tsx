"use client";
import Image from "next/image";
import Badge from "../ui/Badge";

interface WhatWeDoItem {
    id: string;
    title: string;
    description: string;
    image: string;
    number: string;
}

export default function WhatWeDoSection() {
    const whatWeDoItems: WhatWeDoItem[] = [
        {
            id: "1",
            title: "PEB Plus",
            description:
                "A complete PEB + Civil + EPC execution model designed for faster approvals, optimized steel usage, and predictable project timelines. Ideal for manufacturers seeking single-point responsibility.",
            image: "/home/What-We-Do1.jpg",
            number: "01",
        },
        {
            id: "2",
            title: "PEB Structure",
            description:
                "Engineered pre-engineered buildings for factories and warehouses, designed for high load performance, crane systems, ventilation planning, and long service life.",
            image: "/home/What-We-Do2.jpg",
            number: "02",
        },
        {
            id: "3",
            title: "Turnkey Projects",
            description:
                "End-to-end industrial EPC solutions, covering planning, civil construction, steel fabrication, erection, and coordination, enabling faster commissioning with minimal operational disruption.",
            image: "/home/What-We-Do3.jpg",
            number: "03",
        },
        {
            id: "4",
            title: "PEB Precast",
            description:
                "PEB Precast integrates pre-engineered steel structures with factory-made concrete components. This hybrid system ensures quick installation, superior strength, and cost efficiency. Perfect for warehouses, factories, and large-scale commercial projects.",
            image: "/home/What-we-do-4.jpg",
            number: "04",
        },
    ];

    return (
        <section className="w-full relative">
            {/* Background Image */}
            {/* <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('/home/What-We-Do-bg.png')",
                }}
            ></div> */}

            {/* Decorative Graphics */}
            <div className="absolute top-0 left-0 w-44 h-28 lg:w-130 lg:h-96 opacity-30">
                <Image
                    src="/home/What-We-Do-bg-2.png"
                    alt="Decorative Graphics"
                    width={474}
                    height={360}
                />
            </div>

            <div className="container mx-auto px-4 md:px-10 py-12 lg:py-16">
                {/* Section Header */}
                <div className="text-center space-y-4 lg:space-y-3 mb-12 lg:mb-16">
                    <Badge text="Projects" />
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-play leading-6xl">
                        <span className="text-(--text-primary)">What We </span>
                        <span className=" text-(--text-brand)">Do</span>
                    </h2>

                    <p className="text-sm sm:text-base lg:text-lg text-(--text-primary) font-opensans  leading-xl max-w-5xl mx-auto">
                        We deliver integrated industrial construction solutions that reduce execution risk, control costs, and accelerate operational readiness.
                    </p>
                </div>

                {/* What We Do Grid */}
                <div className="w-full max-w-screen-2xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 xl:gap-10 px-2">
                        {whatWeDoItems.map((item, index) => (
                            <div key={item.id} className="group w-full max-w-md h-full mx-auto">
                                <div
                                    key={item.id}
                                    className="
                                    group
                                    transition-all duration-300
                                    filter
                                    group-hover:drop-shadow-[0px_0px_3px_#ba2028]
                                    h-full
                                    "
                                >
                                    <div
                                        className="
                                        bg-(--primary-foreground)
                                        border border-(--border-primary)
                                        hover:border-(--border-brand)
                                        rounded-xl
                                        h-full overflow-hidden
                                        transition-transform duration-300
                                        group-hover:-translate-y-2
                                        "
                                        style={{ clipPath: "polygon(3.75rem 0, 100% 0, 100% 100%, 0 100%, 0 3.75rem)" }}
                                    >
                                        {/* Image Container */}
                                        <div className="relative h-64 w-full">
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                fill
                                                className="object-cover rounded-xl"
                                            />

                                            {/* Number Badge */}
                                            <div className="absolute -bottom-7 left-8 z-10">
                                                <div className="w-12 h-12 bg-black border border-(--border-light) rounded-full flex items-center justify-center">
                                                    <span className="text-lg font-bold text-(--text-white) font-play leading-none">
                                                        {item.number}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pt-12 pb-8 px-8 space-y-3">
                                            <h3 className="text-sm lg:text-xl font-bold text-(--text-primary) font-play leading-tight">
                                                {item.title}
                                            </h3>
                                            <p className="xl:text-base md:text-xs text-sm text-(--text-muted) font-opensans line-clamp-4 leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section >
    );
}
