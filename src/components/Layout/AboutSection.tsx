import React from 'react';

const AboutSection = () => {
    return (
        <section className="relative w-full py-20 bg-(--primary-foreground) overflow-hidden">
            {/* Background Wireframe Placeholder */}
            {/* You can replace this with an actual image later */}
            <div className="absolute left-10 bottom-0 opacity-10 pointer-events-none">
                {/* This div represents the wireframe building in the background-left */}
                <div className="w-[400px] h-[300px] border-2 border-dashed border-gray-400"></div>
            </div>

            {/* Geometric Shapes (Top-Left & Bottom-Right) */}
            <div className="absolute -top-10 -left-10 w-40 h-24 bg-gray-300 transform -rotate-12 opacity-50 z-0"></div>
            <div className="absolute -bottom-10 -right-10 w-60 h-32 bg-gray-300 transform -rotate-6 opacity-50 z-0"></div>


            <div className="container mx-auto px-4 md:px-10 xl:pl-36 xl:pr-22 relative z-10 flex flex-col xl:flex-row items-center gap-10 xl:gap-0">

                {/* Left Side: Title */}
                <div className="w-full xl:w-4/11">
                    <h2 className="text-(--text-secondary) font-bold text-3xl md:text-4xl xl:text-5xl leading-tight tracking-wide font-play">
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
