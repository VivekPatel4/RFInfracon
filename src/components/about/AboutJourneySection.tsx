import React from 'react';

export default function AboutJourneySection() {
    const studiesList = [
        "Factory operations",
        "Machinery requirements",
        "Storage needs",
        "Material movement",
        "Expansion plans"
    ];

    return (
        <section className="w-full bg-(--primary-foreground) py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-20 xl:px-0 relative">
            <div className="container mx-auto px-4 md:px-10 space-y-10 sm:space-y-14">
                
                {/* 1. Our Journey Towards Industrial Excellence */}
                <div className="space-y-4 sm:space-y-6">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-primary)">
                        Our Journey Towards <span className="text-(--text-brand)">Industrial Excellence</span>
                    </h2>
                    <div className="space-y-3 sm:space-y-4">
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            Ridhish Factory Infracon started with a clear objective: helping industries build reliable infrastructure through engineering-focused construction solutions. Over time, our work expanded from structural fabrication to complete PEB buildings, industrial sheds, warehouses, and turnkey industrial projects.
                        </p>
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            Over the years, we have developed expertise in designing and executing pre-engineered buildings, factory sheds, warehouses, and customized steel structures for different industrial applications.
                        </p>
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            Our commitment has always remained focused on quality workmanship, transparent execution, and creating long-term value for our clients.
                        </p>
                    </div>
                </div>

                <hr className="border-(--border-gray)" />

                {/* 2. Our Manufacturing & Engineering Capability */}
                <div className="space-y-4 sm:space-y-6">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-primary)">
                        Our Manufacturing & <span className="text-(--text-brand)">Engineering Capability</span>
                    </h2>
                    <div className="space-y-3 sm:space-y-4">
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            Our capabilities cover PEB structure design and engineering, pre-engineered building manufacturing, structural steel fabrication, industrial shed construction, warehouse construction, and turnkey industrial EPC execution.
                        </p>
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            Our engineering team works closely with clients during the planning stage to understand building requirements, machinery loads, operational flow, and expansion needs before finalizing the structural solution.
                        </p>
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            This enables us to deliver industrial structures that meet project requirements while maintaining efficiency, reliability, and future expansion flexibility.
                        </p>
                    </div>
                </div>

                <hr className="border-(--border-gray)" />

                {/* 3. Our Industrial Project Approach */}
                <div className="space-y-4 sm:space-y-6">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-(--text-primary)">
                        Our Industrial <span className="text-(--text-brand)">Project Approach</span>
                    </h2>
                    <div className="space-y-3 sm:space-y-4">
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            Every industrial project begins with understanding the business requirement, not only the building requirement.
                        </p>
                        
                        <div className="py-2 space-y-3">
                            <p className="text-(--text-primary) font-semibold font-opensans text-sm sm:text-base md:text-lg">
                                Our team studies:
                            </p>
                            <ul className="space-y-2 sm:space-y-2.5 pl-2 sm:pl-4">
                                {studiesList.map((item, index) => (
                                    <li key={index} className="flex items-center gap-3 text-(--text-secondary) font-opensans text-sm sm:text-base md:text-lg">
                                        <span className="w-2 h-2 rounded-full bg-(--text-brand) shrink-0"></span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            Based on these factors, we develop the right structural solution, including engineering, fabrication planning, and execution strategy.
                        </p>
                        <p className="text-(--text-secondary) text-justify font-opensans leading-relaxed text-sm sm:text-base md:text-lg max-w-full">
                            From design and fabrication to erection and final handover, RF Infra follows a coordinated approach to deliver reliable industrial infrastructure.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}
