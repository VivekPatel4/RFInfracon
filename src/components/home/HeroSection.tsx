'use client';
import React from 'react';
import { ArrowRight, PlayCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectCreative } from 'swiper/modules';
import Image from 'next/image';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-creative';

const VideoSlide = ({ desktopSrc, mobileSrc }: { desktopSrc?: string; mobileSrc?: string }) => {
    const videoRef = React.useRef<HTMLVideoElement>(null);

    React.useEffect(() => {
        if (videoRef.current) {
            videoRef.current.load(); // Force reload to ensure sources are picked up
            const playPromise = videoRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch((error) => {
                    console.log("Auto-play was prevented:", error);
                });
            }
        }
    }, [desktopSrc, mobileSrc]);

    return (
        <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
        >
            {mobileSrc && (
                <source
                    src={`${process.env.NEXT_PUBLIC_BASE_URL}${mobileSrc}`}
                    type="video/mp4"
                    media="(max-width: 768px)"
                />
            )}
            {desktopSrc && (
                <source
                    src={`${process.env.NEXT_PUBLIC_BASE_URL}${desktopSrc}`}
                    type="video/mp4"
                />
            )}
        </video>
    );
};

const HeroSection = () => {
    const { banners } = useSelector((state: RootState) => state.banner);
    const [swiperInstance, setSwiperInstance] = React.useState<any>(null);
    return (
        <section className="relative w-full h-auto min-h-[600px] xl:h-[800px] flex items-center overflow-hidden">
            {/* Default Video Background - Only show when no banners are available */}
            {(!banners || banners.length === 0) && (
                <div className="absolute inset-0 z-0">
                    <div className="relative w-full h-full">
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                            className="w-full h-full object-cover"
                        >
                            <source src="/home/herovideo3.mp4" type="video/mp4" />
                        </video>
                        {/* <div className="absolute inset-0 bg-black/60"></div> */}
                    </div>
                </div>
            )}

            {/* Swiper Overlay - Only rendered when API data is available */}
            {banners && banners.length > 0 && (
                <div className="absolute inset-0 z-0 group">
                    <Swiper
                        onSwiper={setSwiperInstance}
                        key={banners.length}
                        spaceBetween={0}
                        centeredSlides={true}
                        allowTouchMove={false}
                        simulateTouch={false}
                        noSwiping={true}
                        observer={true}
                        observeParents={true}
                        loop={true}
                        speed={1000}
                        autoplay={{
                            delay: 5000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: false,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        navigation={{
                            prevEl: '.prev-slide',
                            nextEl: '.next-slide',
                        }}
                        effect={'creative'}
                        creativeEffect={{
                            prev: {
                                shadow: false,
                                translate: [0, 0, -1],
                            },
                            next: {
                                translate: ['100%', 0, 0],
                            },
                        }}
                        modules={[Autoplay, Pagination, Navigation, EffectCreative]}
                        className="w-full h-full"
                        style={{
                            '--swiper-pagination-color': '#ba2028',
                        } as React.CSSProperties}
                    >
                        {banners.map((banner, index) => (
                            <SwiperSlide key={banner._id || index}>
                                <div
                                    className="relative w-full h-full"
                                    onClick={() => {
                                        if (window.innerWidth < 1024 && swiperInstance) {
                                            swiperInstance.slideNext();
                                        }
                                    }}
                                >
                                    {(banner.desktopImage?.toLowerCase().endsWith('.mp4') || banner.mobileImage?.toLowerCase().endsWith('.mp4')) ? (
                                        <VideoSlide
                                            desktopSrc={banner.desktopImage}
                                            mobileSrc={banner.mobileImage}
                                        />
                                    ) : (
                                        <div className="w-full h-full relative">
                                            <Image
                                                src={`${process.env.NEXT_PUBLIC_BASE_URL}${banner.desktopImage}`}
                                                className="hidden md:block w-full h-full object-cover"
                                                alt="Hero Banner"
                                                fill
                                                unoptimized
                                            />
                                            <Image
                                                src={`${process.env.NEXT_PUBLIC_BASE_URL}${banner.mobileImage || banner.desktopImage}`}
                                                className="block md:hidden w-full h-full object-cover"
                                                alt="Hero Banner"
                                                fill
                                                unoptimized
                                            />
                                        </div>
                                    )}
                                    {/* <div className="absolute inset-0 bg-black/60"></div> */}
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Navigation Buttons */}
                    <button className="prev-slide opacity-0 group-hover:opacity-100 absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 text-white transition-all duration-300 cursor-pointer backdrop-blur-sm border border-white/10 group">
                        <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
                    </button>
                    <button className="next-slide opacity-0 group-hover:opacity-100 absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 text-white transition-all duration-300 cursor-pointer backdrop-blur-sm border border-white/10 group">
                        <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                </div>
            )}

            {/* <div className="container mx-auto px-4 sm:px-0 py-12 xl:py-0 relative z-20 flex flex-col xl:flex-row items-start justify-between gap-10 xl:gap-0">
                <div className="w-full xl:w-auto flex flex-col gap-6 text-left">
                    <div className="flex items-baseline gap-1">
                        <div className="hidden sm:block w-20 sm:w-24 md:w-40 h-px bg-(--primary-background) border border-(--text-brand)" />
                        <h2 className="text-sm sm:text-base md:text-lg font-bold leading-relaxed text-(--text-brand) -ml-0.5">
                            WELCOME TO RF INFRACON
                        </h2>
                    </div>

                    <div className="ml-0 sm:ml-24 md:ml-40">
                        <h1 className="text-2xl sm:text-4xl md:text-5xl max-w-[90%] md:max-w-[80%] lg:max-w-[60%] font-bold text-(--text-white) mb-4 md:mb-5">
                            <span className="text-(--text-white)">PEB STRUCTURE</span><br />
                            <span className="text-(--text-brand)">Factory</span><br />
                            <span className="text-(--text-brand)">Infracon</span>
                        </h1>

                        <p className="text-[#DBDBDB] text-justify font-opensans text-lg leading-8 tracking-wider max-w-2xl delay-200">
                            Ridhish Factory Infracon can provide stop-to-cease PEB steel buildings, industrial sheds, warehouses, and turnkey industrial EPC projects across Ahmedabad and Gujarat.
                            From design and engineering to fabrication, civil works, and erection, we build commercial infrastructure that is sturdy, compliant, rapid to execute, and future-prepared.
                            Serving Ahmedabad, Changodar, Sanand, Vatva GIDC, Naroda GIDC, Bavla, Dahej SEZ, Vapi & Gujarat statewide.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto delay-300">
                            <Link suppressHydrationWarning href="/contact-us">
                                <button className="cursor-pointer w-full sm:w-64 xl:w-64 h-14 bg-(--primary-background) hover:bg-[#901f23] text-(--text-white) font-bold flex items-center justify-center gap-2 transition-all uppercase text-base tracking-wide hover:scale-105 duration-300">
                                    Contact Us <ArrowRight className="w-5 h-5" />
                                </button>
                            </Link>
                            <button className="cursor-pointer w-full sm:w-64 xl:w-64 h-14 border border-(--border-light) text-(--text-white) hover:bg-white/10 font-bold flex items-center justify-center gap-2 transition-all uppercase text-base tracking-wide hover:scale-105 duration-300">
                                <PlayCircle className="w-5 h-5" /> Watch Video
                            </button>
                        </div>
                    </div>
                </div>

                <div className="w-full xl:w-1/2 flex justify-center xl:justify-end mt-10 xl:mt-32">
                    <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-lg xl:w-fit xl:max-w-none delay-300">
                        <div
                            className="w-full xl:w-52 h-24 backdrop-blur-sm bg-[#00000052] flex flex-col items-center justify-center text-center group transition-colors"
                            style={{
                                borderWidth: '0.5px',
                                borderStyle: 'solid',
                                borderImageSource: 'linear-gradient(112.62deg, #FF0009 -0.81%, #FFFFFF 36.99%, #FFFFFF 59.77%, #FF0009 100%)',
                                borderImageSlice: 1
                            }}
                        >
                            <h3 className="text-3xl font-bold text-(--text-white) mb-1">15+</h3>
                            <p className="text-gray-300 text-xs uppercase tracking-wider">Year Experience</p>
                        </div>
                        <div
                            className="w-full xl:w-52 h-24 backdrop-blur-sm bg-[#00000052] flex flex-col items-center justify-center text-center group transition-colors"
                            style={{
                                borderWidth: '0.5px',
                                borderStyle: 'solid',
                                borderImageSource: 'linear-gradient(112.62deg, #FF0009 -0.81%, #FFFFFF 36.99%, #FFFFFF 59.77%, #FF0009 100%)',
                                borderImageSlice: 1
                            }}
                        >
                            <h3 className="text-3xl font-bold text-(--text-white) mb-1">35+</h3>
                            <p className="text-gray-300 text-xs uppercase tracking-wider">Work facilities</p>
                        </div>
                        <div
                            className="w-full xl:w-52 h-24 backdrop-blur-sm bg-[#00000052] flex flex-col items-center justify-center text-center group transition-colors"
                            style={{
                                borderWidth: '0.5px',
                                borderStyle: 'solid',
                                borderImageSource: 'linear-gradient(112.62deg, #FF0009 -0.81%, #FFFFFF 36.99%, #FFFFFF 59.77%, #FF0009 100%)',
                                borderImageSlice: 1
                            }}
                        >
                            <h3 className="text-3xl font-bold text-(--text-white) mb-1">105+</h3>
                            <p className="text-gray-300 text-xs uppercase tracking-wider">Project</p>
                        </div>
                        <div
                            className="w-full xl:w-52 h-24 backdrop-blur-sm bg-[#00000052] flex flex-col items-center justify-center text-center group transition-colors"
                            style={{
                                borderWidth: '0.5px',
                                borderStyle: 'solid',
                                borderImageSource: 'linear-gradient(112.62deg, #FF0009 -0.81%, #FFFFFF 36.99%, #FFFFFF 59.77%, #FF0009 100%)',
                                borderImageSlice: 1
                            }}
                        >
                            <h3 className="text-3xl font-bold text-(--text-white) mb-1">85+</h3>
                            <p className="text-gray-300 text-xs uppercase tracking-wider">Happy Client</p>
                        </div>
                    </div>
                </div>
            </div> */}
        </section>
    );
};

export default HeroSection;
