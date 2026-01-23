import React from 'react';
import Image from 'next/image';

const AboutSection = () => {
    return (
        <section className="relative w-full py-20 bg-(--primary-foreground) overflow-hidden">
            {/* Background Image */}
            <div className="absolute left-0 bottom-0 w-full h-full pointer-events-none">
                <Image
                    src="/home/Abbout-bg1.png"
                    alt="Background"
                    fill
                    className="object-cover"
                />
            </div>

            <div className="container mx-auto px-4 md:px-10 xl:pl-36 xl:pr-22 relative z-10 flex flex-col xl:flex-row items-center gap-10 xl:gap-0">

                {/* Left Side: Title */}
                <div className="w-full xl:w-4/11">
                    <h2 className="text-(--text-secondary) font-bold text-3xl md:text-4xl xl:text-5xl leading-tight tracking-wide font-play animate-slideInLeft">
                        About Ridhish <br />
                        Factory Infracon <br />
                        Pre-Engineered <br />
                        Buildings
                    </h2>
                </div>

                {/* Right Side: Description */}
                <div className="w-full xl:w-7/12">
                    <p className="text-gray-600 font-opensans text-base md:text-xl xl:text-2xl leading-relaxed xl:leading-9 tracking-wide text-justify animate-fadeInUp delay-200">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.
                        Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna.
                        Vivamus ac justo id sapien fermentum pretium. Cras commodo, erat non ultricies vulputate,
                        eros neque placerat eros, et congue est lacus vel augue. Cras commodo, erat non ultricies
                        vulputate, eros neque placerat eros, et congue est lacus vel augue. Cras commodo, erat non
                        ultricies vulputate, eros neque placerat eros, et congue est lacus vel augue. Cras commodo,
                        erat non ultricies vulputate, eros neque placerat eros, et congue est lacus vel augue.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default AboutSection;
