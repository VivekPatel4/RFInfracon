import React from 'react';

interface BuildingSolution {
    title: string;
    description: string;
}

interface BuildingSolutionsProps {
    industryName: string;
    solutions: BuildingSolution[];
}

const BuildingSolutionsSection: React.FC<BuildingSolutionsProps> = ({ industryName, solutions }) => {
    return (
        <section className="w-full bg-(--primary-foreground) py-12 sm:py-16 lg:py-20">
            <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-(--text-primary)">
                        {industryName} Building Solutions
                    </h2>
                </div>

                {/* Solutions Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {solutions.map((solution, index) => (
                        <div
                            key={index}
                            className="w-full h-auto min-h-36 border-[0.5px] border-(--border-secondary) rounded-lg p-6 space-y-3"
                        >
                            {/* Title */}
                            <h3 className="text-xl sm:text-2xl font-bold text-(--text-primary)">
                                {solution.title}
                            </h3>

                            {/* Description */}
                            <p className="text-sm font-opensans sm:text-base text-(--text-muted) leading-relaxed">
                                {solution.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BuildingSolutionsSection;
