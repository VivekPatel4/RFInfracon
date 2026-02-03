import Image from 'next/image';
import Link from 'next/link';
import { IoMdArrowForward } from 'react-icons/io';

const AboutSection = () => {
    return (
        <section className="relative w-full py-20 bg-(--primary-foreground) overflow-hidden">
            {/* Background Image */}
            <div className="absolute left-0 bottom-0 w-full h-full pointer-events-none">
                <Image
                    src="/home/About-bg.png"
                    alt="Background"
                    fill
                    className="object-cover"
                />
            </div>

            <div className="container mx-auto px-4 md:px-10 relative z-10 flex flex-col xl:flex-row items-center gap-10 xl:gap-20">

                {/* Left Side: Title */}
                <div className="w-full xl:w-4/11">
                    <h2 className="text-(--text-secondary) font-bold text-3xl md:text-4xl xl:text-5xl leading-tight tracking-wide font-play animate-slideInLeft">
                        About <span className="text-(--text-brand)">Ridhish</span> <br /> <span className="text-(--text-brand)">Factory Infracon</span>
                    </h2>
                </div>

                {/* Right Side: Description */}
                <div className="w-full">
                    <p className="text-gray-600 font-opensans text-base md:text-lg leading-relaxed xl:leading-9 tracking-wide text-justify animate-fadeInUp delay-200">
                        Ridhish Factory Infracon is a trusted PEB structure manufacturer and industrial construction company in Ahmedabad, specializing in factory setup, industrial shed construction, warehouse development, and turnkey EPC execution.
                    </p>
                    <br />
                    <p className="text-gray-600 font-opensans text-base md:text-lg leading-relaxed xl:leading-9 tracking-wide text-justify animate-fadeInUp delay-200">
                        Unlike established shed contractors, we perform with a machine-driven approach combining structural metal fabrication, PEB layout, and on-site execution under a single responsibility model. This guarantees faster approvals, controlled charges, and predictable shipping timelines.<br />
                    </p>
                    <br />
                    <p className="text-gray-600 font-opensans text-base md:text-lg leading-relaxed xl:leading-9 tracking-wide text-justify animate-fadeInUp delay-200">
                        Our crew supports manufacturing units, logistics companies, pharma plants, food processing facilities, and engineering industries with systems designed for overall load performance, workflow efficiency, and long-term durability.
                    </p>

                    {/* Learn More Button */}
                    <div className="mt-8 animate-fadeInUp delay-300">
                        <Link href="/about-us" className="group inline-flex items-center gap-2 px-6 py-3 bg-(--primary-background) text-white font-opensans font-semibold rounded-md hover:bg-(--text-brand) transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105">
                            Learn More
                            <IoMdArrowForward size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
