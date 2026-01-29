import Image from 'next/image';

export default function AboutSection() {
    return (
        <section className="bg-(--primary-foreground) py-12 sm:py-16 md:py-16 px-4 sm:px-6 md:px-8 lg:px-20 xl:px-0 relative bg-[url('/About/Factory-Infracon-bg.png')] bg-cover bg-center bg-no-repeat">
            <div className="container mx-auto px-4 md:px-10">
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
                    {/* Left Content */}
                    <div className="space-y-3 xl:pr-10">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
                            About <span className="text-(--text-brand)">Ridhish Factory Infracon</span>
                        </h2>
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            Ridhish Factory Infracon specializes in PEB Steel Buildings, business shed creation, warehouse improvement, and turnkey industrial EPC projects. With integrated information throughout design, fabrication, civil works, and erection, we provide single-factor duty for industrial construction initiatives. Our approach is going beyond production. We engineer manufacturing facility environments that guide equipment masses, workflow performance, compliance requirements, and destiny growth, handing over better factory solutions for the current industry.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4 mt-8">
                            {[
                                "Industry-leading engineering know-how",
                                "Cost-effective, execution-centered solutions",
                                "Quality-assured materials and fabrication",
                                "On-time challenge delivery with duty"
                            ].map((item, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <div className="shrink-0 mt-1.5">
                                        <Image
                                            src="/home/true-icon.svg"
                                            alt="Checkmark"
                                            width={20}
                                            height={20}
                                            className="w-5 h-5"
                                        />
                                    </div>
                                    <span className="text-(--text-brand) font-opensans font-medium text-sm sm:text-base md:text-lg leading-tight">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative w-full flex justify-center xl:justify-end">
                        <div className="relative group w-full max-w-sm h-80 sm:max-w-md sm:h-96 md:max-w-lg md:h-112 lg:max-w-xl lg:h-120 xl:max-w-2xl xl:h-[550px]">
                            {/* Decorative Frame */}
                            <div className="absolute z-10 -top-4 -left-4 sm:-top-6 sm:-left-6 w-24 h-24 sm:w-36 sm:h-36 rounded-[20px] border border-(--border-brand) transition-all duration-500 ease-in-out group-hover:-top-2 group-hover:-left-2 group-hover:w-[calc(100%+1rem)] group-hover:h-[calc(100%+1rem)] sm:group-hover:-top-3 sm:group-hover:-left-3 sm:group-hover:w-[calc(100%+1.5rem)] sm:group-hover:h-[calc(100%+1.5rem)] group-hover:rounded-[20px] sm:group-hover:rounded-[30px]"></div>
                            <div className="relative w-full h-full rounded-[20px] sm:rounded-[1.875rem] overflow-hidden z-40">
                                <Image
                                    src="/About/Factory-Infracon.jpg"
                                    alt="Steel Factory Structure"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}