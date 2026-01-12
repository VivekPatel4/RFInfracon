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
}

const Achievements: React.FC<AchievementsProps> = ({
    title = "Our Achievements",
    subtitle = "We offer comprehensive pre-engineered building solutions tailored to your specific needs",
    stats
}) => {
    return (
        <section className="w-full py-16 bg-gradient-to-r from-[#1a1a1a] via-[#4a0e10] to-[var(--bg-brand)] overflow-hidden">
            <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-8">
                <div className="text-center mb-10 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-white)] drop-shadow-lg">
                        {title}
                    </h2>
                    <p className="text-base md:text-lg text-[var(--text-light)] max-w-3xl mx-auto font-light opacity-90">
                        {subtitle}
                    </p>
                </div>

                {/* Flex container for dynamic centering */}
                <div className="flex flex-wrap justify-center gap-6 md:gap-10">
                    {stats?.map((stat, index) => (
                        <div
                            key={index}
                            className="group relative bg-[#00000052] backdrop-blur-md border border-x-white/50 rounded-2xl p-8 sm:p-8 flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-[0_8px_30px_rgb(0,0,0,0.3)] flex-1 min-w-[280px] max-w-[400px]"
                        >
                            <div className="text-5xl md:text-6xl font-extrabold text-[var(--text-white)] tracking-tight group-hover:scale-110 transition-transform duration-300">
                                <CountUp end={Number(stat.value)} />+
                            </div>
                            {/* <div className="h-0.5 w-12 bg-white/30 mb-3 rounded-full group-hover:w-24 group-hover:bg-[var(--primary-background)] transition-all duration-300" /> */}
                            <span className="text-sm md:text-base text-[var(--text-light)] font-medium uppercase tracking-wider opacity-90 group-hover:opacity-100">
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
