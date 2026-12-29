"use client";

import CountUp from "react-countup";

interface Stat {
    value: string | number;
    label: string;
}

interface AchievementsProps {
    title?: string;
    subtitle?: string;
    stats?: Stat[];
    className?: string;
    height?: string;
    width?: string;
    style?: React.CSSProperties;
}

const Achievements: React.FC<AchievementsProps> = ({
    title,
    subtitle,
    stats,
    className,
    height,
    width,
    style
}) => {
    return (
        <section
            className={`py-8 sm:py-12 md:py-16 bg-linear-to-r from-[#8A0109] via-[#BA2028] to-(--primary-background) ${className} overflow-hidden`}
        >
            <div className="container mx-auto px-4 md:px-10 items-center">
                {(title || subtitle) && (
                    <div className="text-center mb-10 space-y-4">
                        {title && (
                            <h2 className="text-4xl md:text-5xl font-bold text-(--text-white) drop-shadow-lg">
                                {title}
                            </h2>
                        )}
                        {subtitle && (
                            <p className="text-base md:text-lg font-opensans text-(--text-white) max-w-3xl mx-auto font-light opacity-90">
                                {subtitle}
                            </p>
                        )}
                    </div>
                )}

                {/* Flex container for dynamic centering */}
                <div className="flex flex-wrap justify-center gap-6 md:gap-15">
                    {stats?.map((stat, index) => (
                        <div
                            key={index}
                            className={`group relative w-66 h-32 ${height} ${width} bg-[#ffffff] rounded-md p-6 flex flex-col items-center justify-center text-center transition-all duration-300 overflow-hidden isolate border border-transparent hover:border-white before:absolute before:inset-0 before:bg-[#ba2028] before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out before:z-[-1] hover:before:scale-x-100 hover:shadow-[0px_0px_5.9px_-1px_#B5272C] hover:backdrop-blur-[15px]`}
                            style={style}
                        >
                            <div className="text-4xl md:text-5xl font-extrabold text-(--text-brand) group-hover:text-white tracking-tight group-hover:scale-110 transition-transform duration-300">
                                <CountUp end={Number(stat.value)} />+
                            </div>
                            <span className="text-xs md:text-sm text-(--text-brand) group-hover:text-white font-opensans font-medium uppercase tracking-wider opacity-90 group-hover:opacity-100">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
