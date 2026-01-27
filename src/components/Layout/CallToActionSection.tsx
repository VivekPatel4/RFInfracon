"use client";
import Image from 'next/image';
import Button from '../ui/Button';
import Link from 'next/link';
import { IoIosArrowRoundForward } from 'react-icons/io';

interface CallToActionSectionProps {
    onQuoteClick?: () => void;
    className?: string;
    title?: string;
    description?: string;
    ButtonName?: string;
}

export default function CallToActionSection({ onQuoteClick, className, title = "Ready to Start Your Next Project?", description = "We’re here to help you achieve your goals with our expert team and proven solutions.", ButtonName = "Get a Quote" }: CallToActionSectionProps) {
    const handleGetQuote = (e: any): void => {
        if (onQuoteClick) {
            e.preventDefault();
            onQuoteClick();
        }
    }

    return (
        <section className={`w-full px-4 sm:px-6 lg:px-12 py-10 lg:py-10 ${className}`}>
            <div className="w-full max-w-screen-2xl mx-auto relative">
                {/* Background Container with Images */}
                <div className="relative bg-(--primary-background) rounded-[2.5rem] overflow-hidden animate-zoomIn">
                    {/* Background Images */}
                    <div className="absolute inset-0 flex">
                        {/* Left Image - Using placeholder or actual if available */}
                        <div className="relative w-1/2 h-full">
                            {/* Assuming images might not exist, but using provided paths */}
                            <Image
                                src="/home/Ready-to-Start-bg.png"
                                alt="Construction Background Left"
                                fill
                                className="w-full h-full object-cover opacity-[0.17]"
                            />
                        </div>
                        <div className="relative w-1/2 h-full">
                            <Image
                                src="/home/Ready-to-Start-bg.png"
                                alt="Construction Background Right"
                                fill
                                className="w-full h-full object-cover opacity-[0.17]"
                            />
                        </div>
                    </div>

                    {/* Content Overlay */}
                    <div className="relative z-10 px-4 sm:px-6 lg:px-14 py-12 lg:py-14">
                        <div className="text-center space-y-6 lg:space-y-6">
                            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-(--text-white) font-play leading-tight animate-fadeInUp delay-100">
                                {title}
                            </h2>

                            <p className="text-base sm:text-lg lg:text-2xl text-(--text-white) font-opensans leading-relaxed max-w-5xl mx-auto animate-fadeInUp delay-200">
                                {description}
                            </p>

                            <div className="pt-4 flex justify-center animate-fadeInUp delay-300">
                                <Link suppressHydrationWarning href={"/contactUs"}>
                                    <Button
                                        text={ButtonName}
                                        text_font_size="text-lg lg:text-2xl"
                                        text_color="text-[var(--text-secondary)]"
                                        fill_background_color="bg-white"
                                        border_border_radius="rounded-md"
                                        border_border="none"
                                        className="px-6 py-3 lg:px-8 lg:py-3 bg-(--primary-foreground) transition-transform hover:scale-105 duration-300"
                                        onClick={handleGetQuote}
                                        endIcon={<IoIosArrowRoundForward />}
                                    /></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
