"use client";
import { useState } from "react";
import Image from "next/image";
import RatingBar from "../ui/RatingBar";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Badge from "../ui/Badge";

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
            name: "Narendra Sharma",
            message:
                "RF Infracon provided exceptional service for our industrial shed. The structural integrity and finish are impressive. Highly satisfied with their professionalism.",
            rating: 5,
        },
        {
            id: "2",
            name: "Rahul Sharma",
            message:
                "Excellent service and timely delivery. The team at RF Infracon is highly professional and dedicated to their work. Highly recommended for industrial projects.",
            rating: 4,
        },
        {
            id: "3",
            name: "Prateek Patel",
            message:
                "The quality of the PEB structure provided was top-notch. They understood our requirements perfectly and delivered exactly what we needed within the budget.",
            rating: 5,
        },
        {
            id: "4",
            name: "Amit Verma",
            message:
                "Great experience working with Ridhish Factory. Their expertise in turnkey projects is evident in the flawless execution of our warehouse construction.",
            rating: 5,
        },
        {
            id: "5",
            name: "Vinay Patel",
            message:
                "We engaged RF Infracon for a large-scale cold storage facility. Their attention to detail and adherence to safety standards were commendable.",
            rating: 4,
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

    const [touchStart, setTouchStart] = useState<number | null>(null);
    const [touchEnd, setTouchEnd] = useState<number | null>(null);

    const minSwipeDistance = 50;

    const onTouchStart = (e: React.TouchEvent) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;
        if (isLeftSwipe) {
            handleNext();
        }
        if (isRightSwipe) {
            handlePrevious();
        }
    };

    return (
        <section className="w-full bg-[#EFEDED]">
            <div className="container mx-auto px-4 md:px-10 py-8 sm:py-12 md:py-16 lg:py-24">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
                    <div className="hidden xl:flex flex-1 flex-col items-center lg:items-start space-y-24 lg:space-y-48">
                        <div className="relative w-20 h-20 lg:w-32 lg:h-32 animate-float-1">
                            <Image
                                src="/home/quote.png"
                                alt="Quote Icon"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <div className="relative w-16 h-20 lg:w-28 lg:h-32 animate-float-2">
                            <Image
                                src="/home/box1.png"
                                alt="Decorative Graphics"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>

                    <div className="w-full xl:flex-2 space-y-8 lg:space-y-12">
                        <div className="text-center space-y-4 lg:space-y-3">
                            <Badge text="Reviews" variant={"outline"} />
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-play leading-tight">
                                <span className="text-(--text-primary)">What Our </span>
                                <span className=" text-(--text-brand)">Clients Say</span>
                            </h2>

                            <p className="text-sm sm:text-base lg:text-lg text-(--text-secondary) font-opensans leading-relaxed">
                                We build long-term partnerships by delivering reliable results, transparent communication, and centers that perform reliably under real commercial situations.
                            </p>
                        </div>

                        <div className="relative">
                            <div 
                                className="bg-(--primary-foreground) shadow-[0px_0px_10.3px_-1px_#00000082] p-6 lg:p-8 relative overflow-hidden w-full lg:w-[800px] h-auto lg:h-[297px] flex flex-col justify-center z-15 mx-auto transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 touch-pan-y"
                                onTouchStart={onTouchStart}
                                onTouchMove={onTouchMove}
                                onTouchEnd={onTouchEnd}
                            >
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
                                <p className="text-base sm:text-lg lg:text-xl text-(--text-secondary) font-opensans leading-relaxed mb-6 lg:mb-8 text-center relative z-10 animate-fadeIn min-h-[5rem] flex items-center justify-center select-none">
                                    {testimonials[currentTestimonial]?.message}
                                </p>
                                {/* Client Name */}
                                <div className="text-center relative z-10">
                                    <h4 className="text-xl lg:text-2xl  text-(--text-primary) font-play animate-fadeIn">
                                        {testimonials[currentTestimonial]?.name}
                                    </h4>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-6 md:gap-12">
                            <button
                                onClick={handlePrevious}
                                // className="w-10 h-10 lg:w-14 lg:h-14 flex items-center justify-center border-[0.5px] border-(--border-primary) hover:bg-black hover:text-(--text-white) transition-colors duration-300 bg-transparent active:scale-95"
                                aria-label="Previous testimonial"
                            >
                                <IoIosArrowBack size={24} className="cursor-pointer transition-transform duration-300 group-hover:-translate-x-1" />
                            </button>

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
                                // className="w-10 h-10 lg:w-14 lg:h-14 flex items-center justify-center border-[0.5px] border-(--border-primary) hover:bg-black hover:text-(--text-white) transition-colors duration-300 bg-transparent active:scale-95"
                                aria-label="Next testimonial"
                            >
                                <IoIosArrowForward size={24} className="cursor-pointer transition-transform duration-300 group-hover:translate-x-1" />
                            </button>
                        </div>
                    </div>

                    <div className="hidden xl:flex flex-1 justify-center lg:justify-start">
                        <div className="relative w-20 h-24 lg:w-32 lg:h-40 right-20 animate-float-3">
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
