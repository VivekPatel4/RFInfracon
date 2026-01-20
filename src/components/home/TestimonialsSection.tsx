"use client";
import { useState } from "react";
import Image from "next/image";
import RatingBar from "../ui/RatingBar";

interface Testimonial {
    id: string;
    name: string;
    message: string;
    rating: number;
}

export default function TestimonialsSection() {
    const [currentTestimonial, setCurrentTestimonial] = useState<number>(0);

    const testimonials: Testimonial[] = [
        {
            id: "1",
            name: "Naushad Khan",
            message:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.",
            rating: 5,
        },
        {
            id: "2",
            name: "Rahul Sharma",
            message:
                "Excellent service and timely delivery. The team at RF Infracon is highly professional and dedicated to their work. Highly recommended for industrial projects.",
            rating: 5,
        },
        {
            id: "3",
            name: "Priya Patel",
            message:
                "The quality of the PEB structure provided was top-notch. They understood our requirements perfectly and delivered exactly what we needed within the budget.",
            rating: 4,
        },
        {
            id: "4",
            name: "Amit Verma",
            message:
                "Great experience working with Ridhish Factory. Their expertise in turnkey projects is evident in the flawless execution of our warehouse construction.",
            rating: 5,
        },
    ];

    const handlePrevious = (): void => {
        setCurrentTestimonial((prev) =>
            prev > 0 ? prev - 1 : testimonials.length - 1
        );
    };

    const handleNext = (): void => {
        setCurrentTestimonial((prev) =>
            prev < testimonials.length - 1 ? prev + 1 : 0
        );
    };

    return (
        <section className="w-full bg-[#EFEDED]">
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-20 py-16 lg:py-24">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    {/* Left Decorative Elements */}
                    <div className="hidden xl:flex w-full lg:w-1/4 flex-col items-center lg:items-start space-y-24 lg:space-y-48">
                        {/* Note: User had large space-y (48/71) - keeping it manageable or as requested */}
                        <div className="relative w-20 h-20 lg:w-32 lg:h-32">
                            {/* Placeholder for quote icon if missing */}
                            {/* <Image src="/images/img_ri_double_quotes_r.svg" ... /> */}
                            {/* Since images might be missing, I'll use a text quote or simple div if image fails. But user provided code. I will use the code images but formatted. */}
                            <Image
                                src="/home/quote.png"
                                alt="Quote Icon"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <div className="relative w-16 h-20 lg:w-28 lg:h-32">
                            <Image
                                src="/home/box1.png"
                                alt="Decorative Graphics"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>

                    {/* Center Content */}
                    <div className="w-full space-y-8 lg:space-y-12">
                        {/* Section Header */}
                        <div className="text-center space-y-4 lg:space-y-3">
                            <div className="inline-flex px-6 py-1 bg-[#3333334D] rounded-full">
                                <span className="text-sm text-(--text-secondary) font-play font-normal leading-sm uppercase tracking-wider">
                                    Reviews
                                </span>
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-play leading-tight">
                                <span className="text-(--text-primary)">What Our </span>
                                <span className=" text-(--text-brand)">Clients Say</span>
                            </h2>

                            <p className="text-sm sm:text-base lg:text-lg text-(--text-secondary) font-play font-normal leading-relaxed">
                                We offer comprehensive pre-engineered building solutions
                                tailored to your specific needs.
                            </p>
                        </div>

                        {/* Testimonial Card */}
                        <div className="relative">
                            <div className="bg-white shadow-[0px_0px_10.3px_-1px_#00000082] p-6 lg:p-8 relative overflow-hidden w-full lg:w-[800px] h-auto lg:h-[297px] flex flex-col justify-center z-15 mx-auto transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                                {/* Corner Borders */}
                                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-(--border-brand) z-20"></div>
                                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-(--border-brand) z-20"></div>
                                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-(--border-brand) z-20"></div>
                                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-(--border-brand) z-20"></div>

                                <div className="flex justify-center mb-6 lg:mb-9 relative z-10">
                                    <RatingBar
                                        rating={testimonials[currentTestimonial]?.rating || 5}
                                        className="justify-center"
                                    />
                                </div>
                                {/* Message */}
                                <p className="text-base sm:text-lg lg:text-xl text-(--text-secondary) font-play font-normal leading-relaxed mb-6 lg:mb-8 text-center relative z-10 animate-fadeIn">
                                    {testimonials[currentTestimonial]?.message}
                                </p>
                                {/* Client Name */}
                                <div className="text-center relative z-10">
                                    <h4 className="text-xl lg:text-2xl font-normal text-(--text-primary) font-play animate-fadeIn">
                                        {testimonials[currentTestimonial]?.name}
                                    </h4>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Dots */}
                        <div className="flex items-center justify-center gap-6 md:gap-12">
                            <button
                                onClick={handlePrevious}
                                className="w-10 h-10 lg:w-14 lg:h-14 flex items-center justify-center border-[0.5px] border-(--border-primary) hover:bg-black hover:text-(--text-white) transition-colors duration-300 bg-transparent active:scale-95"
                                aria-label="Previous testimonial"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M15 18l-6-6 6-6" />
                                </svg>
                            </button>

                            {/* Dots */}
                            <div className="flex items-center gap-2 lg:gap-4">
                                {testimonials.map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-3 h-3 lg:w-4 lg:h-4 transition-colors duration-300 cursor-pointer ${i === currentTestimonial ? "bg-(--primary-background)" : "bg-[#AFAFAF]"}`}
                                        onClick={() => setCurrentTestimonial(i)}
                                    ></div>
                                ))}
                            </div>

                            <button
                                onClick={handleNext}
                                className="w-10 h-10 lg:w-14 lg:h-14 flex items-center justify-center border-[0.5px] border-(--border-primary) hover:bg-black hover:text-(--text-white) transition-colors duration-300 bg-transparent active:scale-95"
                                aria-label="Next testimonial"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Right Decorative Element */}
                    <div className="hidden xl:flex w-full lg:w-1/4 justify-center lg:justify-start">
                        <div className="relative w-20 h-24 lg:w-32 lg:h-40 right-20">
                            <Image
                                src="/home/box2.png"
                                alt="Decorative Graphics Right"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
