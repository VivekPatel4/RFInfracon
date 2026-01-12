import React from 'react';

const AboutSection = () => {
    return (
        <section className="relative w-full py-20 bg-white overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 pointer-events-none bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("/home/Abbout-bg.png")' }}
            ></div>


            <div className="container mx-auto px-4 md:px-10 xl:pl-36 xl:pr-22 relative z-10 flex flex-col xl:flex-row items-center gap-10 xl:gap-0">

                {/* Left Side: Title */}
                <div className="w-full xl:w-4/11">
                    <h2 className="text-[#333333] font-bold text-3xl md:text-4xl xl:text-5xl leading-tight tracking-wide font-play">
                        About Ridhish <br />
                        Factory Infracon <br />
                        Pre-Engineered <br />
                        Buildings
                    </h2>
                </div>

                {/* Right Side: Description */}
                <div className="w-full xl:w-7/12">
                    <p className="text-gray-600 text-base md:text-xl xl:text-2xl leading-relaxed xl:leading-9 tracking-wide font-play text-justify">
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
