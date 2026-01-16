'use client';
import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const HeroSection = () => {
    return (
        <section className="relative w-full h-auto min-h-[600px] xl:h-[800px] flex items-center overflow-hidden">
            {/* Swiper Background */}
            <div className="absolute inset-0 z-0">
                <Swiper
                    spaceBetween={0}
                    centeredSlides={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    navigation={false}
                    modules={[Autoplay, Pagination, Navigation]}
                    className="w-full h-full"
                >
                    {/* Slide 1: Video 1 */}
                    <SwiperSlide>
                        <div className="relative w-full h-full">
                            <video
                                key="video1"
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                            >
                                <source src="/home/herovideo1.mp4" type="video/mp4" />
                                {/* Fallback image */}
                                <img src="/home/hero-bg-construction.jpg" alt="Hero Background" className="w-full h-full object-cover" />
                            </video>
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/60"></div>
                        </div>
                    </SwiperSlide>

                    {/* Slide 2: Video 2 */}
                    <SwiperSlide>
                        <div className="relative w-full h-full">
                            <video
                                key="video2"
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                            >
                                <source src="/home/herovideo2.mp4" type="video/mp4" />
                                {/* Fallback image */}
                                <img src="/home/hero-bg-construction.jpg" alt="Hero Background" className="w-full h-full object-cover" />
                            </video>
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/60"></div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="relative w-full h-full">
                            <video
                                key="video2"
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                            >
                                <source src="/home/herovideo3.mp4" type="video/mp4" />
                                {/* Fallback image */}
                                <img src="/home/hero-bg-construction.jpg" alt="Hero Background" className="w-full h-full object-cover" />
                            </video>
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/60"></div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>

            {/* Content Overlay */}
            <div className="container mx-auto px-4 md:px-10 xl:pl-40 xl:pr-10 pt-20 xl:pt-28 pb-10 relative z-20 flex flex-col xl:flex-row items-start justify-between gap-10 xl:gap-0">

                {/* Left Content */}
                <div className="w-full xl:w-auto flex flex-col gap-6 text-left">
                    {/* Welcome Label */}
                    <div className="flex items-center relative animate-slideInLeft">
                        <div className="absolute right-full w-screen mb-1 mr-1 h-0.5 bg-(--primary-background)"></div>
                        <span className=" text-(--text-brand) font-normal text-lg sm:text-xl xl:text-2xl leading-relaxed xl:leading-9 tracking-wide font-play uppercase">
                            Welcome to RF Infracon
                        </span>
                    </div>

                    {/* Main Headline */}
                    <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold uppercase leading-tight xl:leading-tight tracking-wide text-(--text-white) font-play animate-fadeInUp delay-100">
                        PEB STRUCTURE <br />
                        <span className=" text-(--text-brand)">Factory</span> <br />
                        <span className=" text-(--text-brand)">Infracon</span>
                    </h1>

                    {/* Description */}
                    <p className="text-[#DBDBDB] text-lg leading-8 tracking-wider font-normal font-play max-w-2xl animate-fadeInUp delay-200">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.
                        Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna.
                        Vivamus ac justo id sapien fermentum pretium.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto animate-fadeInUp delay-300">
                        <button className="w-full sm:w-64 xl:w-64 h-14 bg-(--primary-background) hover:bg-[#901f23] text-(--text-white) font-bold flex items-center justify-center gap-2 transition-all uppercase text-base tracking-wide hover:scale-105 duration-300">
                            Learn More <ArrowRight className="w-5 h-5" />
                        </button>
                        <button className="w-full sm:w-64 xl:w-64 h-14 border border-(--border-light) text-(--text-white) hover:bg-white/10 font-bold flex items-center justify-center gap-2 transition-all uppercase text-base tracking-wide hover:scale-105 duration-300">
                            <PlayCircle className="w-5 h-5" /> Watch Video
                        </button>
                    </div>
                </div>

                <div className="w-full xl:w-1/2 flex justify-center xl:justify-end mt-10 xl:mt-32">
                    <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-lg xl:w-fit xl:max-w-none animate-zoomIn delay-300">
                        {/* Stat Box 1 */}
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
                        {/* Stat Box 2 */}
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
                        {/* Stat Box 3 */}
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
                        {/* Stat Box 4 */}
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

            </div>
            
        </section>
    );

    /* OLD DESIGN CODE COMMENTED OUT
    return (
        <section
            className="relative w-full h-auto min-h-[600px] xl:h-[800px] flex items-center overflow-hidden"
            style={{
                background: 'linear-gradient(121.87deg, #000000 16.23%, #000000 44%, #492626 69.2%, #BA2028 90.72%)'
            }}
        >
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-[0.12]"
                    style={{ backgroundImage: 'url("home/hero-bg-construction.jpg")' }}
                ></div>

                <div
                    className="absolute inset-0 opacity-25"
                    style={{ backgroundImage: 'url("home/hero-bg-grid.png")', backgroundRepeat: 'repeat' }}
                ></div>
            </div>

            <div className="container mx-auto px-4 md:px-10 xl:pl-40 xl:pr-10 pt-20 xl:pt-28 pb-10 relative z-20 flex flex-col xl:flex-row items-start justify-between gap-10 xl:gap-0">

                <div className="w-full xl:w-auto flex flex-col gap-6 text-left">
                    <div className="flex items-center relative animate-slideInLeft">
                        <div className="absolute right-full w-screen mb-1 mr-1 h-0.5 bg-(--primary-background)"></div>
                        <span className=" text-(--text-brand) font-normal text-lg sm:text-xl xl:text-2xl leading-relaxed xl:leading-9 tracking-wide font-play uppercase">
                            Welcome to RF Infracon
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold uppercase leading-tight xl:leading-tight tracking-wide text-(--text-white) font-play animate-fadeInUp delay-100">
                        PEB STRUCTURE <br />
                        <span className=" text-(--text-brand)">Factory</span> <br />
                        <span className=" text-(--text-brand)">Infracon</span>
                    </h1>

                    <p className="text-[#DBDBDB] text-lg leading-8 tracking-wider font-normal font-play max-w-2xl animate-fadeInUp delay-200">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.
                        Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna.
                        Vivamus ac justo id sapien fermentum pretium.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto animate-fadeInUp delay-300">
                        <button className="w-full sm:w-64 xl:w-64 h-14 bg-(--primary-background) hover:bg-[#901f23] text-(--text-white) font-bold flex items-center justify-center gap-2 transition-all uppercase text-base tracking-wide hover:scale-105 duration-300">
                            Learn More <ArrowRight className="w-5 h-5" />
                        </button>
                        <button className="w-full sm:w-64 xl:w-64 h-14 border border-(--border-light) text-(--text-white) hover:bg-white/10 font-bold flex items-center justify-center gap-2 transition-all uppercase text-base tracking-wide hover:scale-105 duration-300">
                            <PlayCircle className="w-5 h-5" /> Watch Video
                        </button>
                    </div>
                </div>

                <div className="w-full xl:w-1/2 flex justify-center xl:justify-end mt-10 xl:mt-32">
                    <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-lg xl:w-fit xl:max-w-none animate-zoomIn delay-300">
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

            </div>
        </section>
    );
     */
};

export default HeroSection;
