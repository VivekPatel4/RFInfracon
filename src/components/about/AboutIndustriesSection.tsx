import React from 'react';

export default function AboutIndustriesSection() {
    return (
        <section className="w-full bg-(--primary-foreground) py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-20 xl:px-0 relative">
            <div className="container mx-auto px-4 md:px-10">
                <div className="space-y-4 sm:space-y-6">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-primary)">
                        Industries We <span className="text-(--text-brand)">Serve</span>
                    </h2>
                    <div className="space-y-3 sm:space-y-4">
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            Our industrial infrastructure solutions support businesses across various sectors including:
                        </p>
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            Engineering and manufacturing industries, automotive and ancillary units, chemical and pharma industries, logistics and warehousing companies, food processing industries, and other industrial applications.
                        </p>
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            By understanding sector-specific requirements, we create structures that align with operational needs and future business growth.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
