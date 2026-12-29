"use client";
import { Suspense } from 'react';
import FAQSection from '@/components/Layout/FAQSection';
import Banner from '@/components/ui/Banner';
import Image from 'next/image';
import { useSearchParams } from "next/navigation";


const ProductDetailContent = () => {
    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const sections = [
        {
            image: "/Products/Product.jpg",
            alt: "Structure System",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium."
        },
        {
            image: "/Products/Product.jpg",
            alt: "Structure Detail",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium."
        }
    ];

    const faqs = [
        {
            question: 'What is the typical construction timeline for a manufacturing facility?',
            answer: 'Construction timelines vary based on project size and complexity, but typically range from 4-8 months for standard manufacturing facilities. Our pre-engineered approach significantly reduces construction time compared to conventional methods.'
        },
        {
            question: 'Can the building be expanded in the future?',
            answer: 'Yes, our PEB structures are designed with future expansion in mind. We can easily add bays, extend the length, or increase the height of your facility as your business grows.'
        },
        {
            question: 'What crane capacities can be accommodated?',
            answer: 'Our structures can support crane capacities ranging from 5 tons to 50+ tons, with custom engineering available for specialized requirements. We integrate crane support systems directly into the building design.'
        },
        {
            question: 'Are these buildings suitable for heavy machinery?',
            answer: 'Absolutely. Our manufacturing facilities are specifically designed to accommodate heavy machinery, with reinforced foundations, proper load distribution, and adequate floor loading capacity.'
        }
    ];

    return (
        <>
            <div>
                <div>
                    <Banner backgroundImage="/Products/Banner2.svg" breadcrumb="OUR PRODUCTS" children={<h1>Primary Frames <span className='text-(--text-brand)'>(Columns & Rafters)</span></h1>} description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium." />
                </div>

                <div className='p-8' >
                    <Image src="/Products/Product.jpg" alt="Product Image"
                        width={1200}
                        height={600}
                        className='h-72 md:h-100 lg:h-152 w-full object-cover rounded-[40px]' />
                </div>

                <div className='px-4 py-8 md:px-12 md:py-12 lg:px-24 lg:py-16 text-center bg-[url("/Products/SectionBG.svg")] bg-cover bg-center bg-no-repeat'>
                    <h2 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-4'>Primary Frames (Columns & Rafters)</h2>
                    <span className='text-sm md:text-base lg:text-lg font-opensans text-(--text-secondary) inline-block max-w-4xl mx-auto'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.</span>
                </div>

                <div className='px-6 py-12 md:px-16 lg:px-32 lg:py-24 flex flex-col gap-16 md:gap-24'>
                    {sections.map((section, index) => (
                        <div key={index} className='flex flex-col lg:flex-row items-center gap-8 md:gap-12'>
                            <div className={`flex-1 w-full order-1 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                                <Image src={section.image} alt={section.alt} width={800} height={600} className='w-full h-64 md:h-80 lg:h-96 object-cover' />
                            </div>
                            <div className={`flex-1 order-2 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                                <p className='text-base md:text-lg font-opensans text-(--text-secondary) leading-relaxed'>
                                    {section.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className='bg-gray-100'>
                    <div className='grid grid-cols-1 md:grid-cols-2'>
                        <div className=' rounded-3xl flex items-center justify-center aspect-4/3'>
                            <Image src="/Products/Product.jpg" alt="Connection Detail 1" width={600} height={300} className='w-full h-full object-cover' />
                        </div>
                        <div className='bg-gray-50 rounded-3xl flex items-center justify-center aspect-4/3'>
                            <Image src="/Products/Product.jpg" alt="Connection Detail 2" width={600} height={300} className='w-full h-full object-cover' />
                        </div>
                    </div>
                </div>

                <div className='px-6 md:px-10 py-16'>
                    <div className='bg-[#BA202824] rounded-4xl px-6 py-12 md:p-16 relative overflow-hidden'>
                        {/* Background Image */}
                        <div className="absolute inset-0 z-0 opacity-40">
                            <Image src="/Products/Section2BG.svg" alt="Background Pattern" fill className="object-cover" />
                        </div>

                        <div className=" relative z-10">
                            <h2 className='text-2xl md:text-3xl lg:text-4xl font-bold max-w-3xl mx-auto mb-6 sm:mb-10'>Why Choose Primary Frames ?</h2>
                            <div className='grid gap-4 md:gap-6 max-w-3xl mx-auto'>
                                {[
                                    "Faster construction time - up to 50% quicker than conventional buildings",
                                    "Cost-effective with reduced material waste",
                                    "Customizable designs for specific requirements",
                                    "Low maintenance requirements",
                                    "High structural integrity and durability"
                                ].map((item, index) => (
                                    <div key={index} className='flex items-start gap-4'>
                                        <div className='shrink-0 mt-1'>
                                            <Image src="/Service/service-true-icon.png" alt="Background Pattern" width={24} height={24} className="object-cover" />
                                        </div>
                                        <p className='text-base md:text-lg font-opensans text-gray-800 font-medium leading-relaxed'>{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className='bg-(--bg-base) px-6 py-12 md:p-16 relative overflow-hidden'>
                    {/* Background Image - Bottom Right */}
                    <div className='absolute hidden lg:block bottom-0 right-0 w-64 h-64 md:w-1/2 md:h-1/2 z-0 pointer-events-none'>
                        <Image src="/Products/warehouse.svg" alt="Background" fill className='object-contain' />
                    </div>

                    <div className='flex flex-col lg:flex-row gap-12 lg:gap-20 items-center relative z-10'>
                        {/* Left Column - Image Collage */}
                        <div className='flex-1 w-full max-w-xl lg:max-w-none'>
                            <div className='relative'>
                                {/* Decorative Offset Border */}
                                <div className='absolute w-1/2 h-1/2 top-0 left-0 -translate-x-4 -translate-y-4 border-t-2 border-l-2 border-(--border-tertiary) rounded-3xl z-0 hidden md:block'></div>
                                <div className='absolute w-1/2 h-1/2 bottom-0 right-0 translate-x-4 translate-y-4 border-b-2 border-r-2 border-(--text-brand) rounded-3xl z-0 hidden md:block'></div>

                                <div className='grid grid-cols-2 relative z-10 bg-(--primary-foreground) rounded-3xl overflow-hidden shadow-lg'>
                                    <div className='aspect-square relative overflow-hidden rounded-tl-3xl'>
                                        <Image src="/Products/Product.jpg" alt="Feature 1" fill className='object-cover' />
                                    </div>
                                    <div className='aspect-square relative overflow-hidden rounded-tr-3xl'>
                                        <Image src="/Products/Product.jpg" alt="Feature 2" fill className='object-cover' />
                                    </div>
                                    <div className='aspect-square relative overflow-hidden rounded-bl-3xl'>
                                        <Image src="/Products/Product.jpg" alt="Feature 3" fill className='object-cover' />
                                    </div>
                                    <div className='aspect-square relative overflow-hidden rounded-br-3xl'>
                                        <Image src="/Products/Product.jpg" alt="Feature 4" fill className='object-cover' />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Text Content */}
                        <div className='flex-1 relative w-full'>
                            <h2 className='text-3xl md:text-4xl font-bold mb-8 text-black'>Key Features of Primary Frames</h2>

                            <div className='space-y-5'>
                                {[
                                    "Main Load-Bearing Members",
                                    "High Strength Steel Sections",
                                    "Optimized & Economical Design",
                                    "Long Span Capability",
                                    "Precision Fabrication",
                                    "Quick Installation",
                                    "Weather & Corrosion Resistance",
                                    "Design Flexibility"
                                ].map((feature, idx) => (
                                    <div key={idx} className='flex items-center gap-4'>
                                        <div className='shrink-0'>
                                            <Image src="/Service/service-true-icon.png" alt="Check" width={24} height={24} />
                                        </div>
                                        <span className='text-lg md:text-xl font-medium font-opensans text-gray-800'>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Project Section */}
                <div className='px-6 md:px-12 lg:px-20 py-8 lg:py-16'>
                    <h2 className='px-12 text-3xl md:text-4xl font-bold mb-4'>Related Project</h2>
                    <p className='px-12 text-base font-opensans md:text-lg text-(--text-secondary) mb-12 max-w-4xl'>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.
                    </p>

                    <div className='relative'>
                        {/* Dark Footer Bar */}
                        <div className='hidden lg:block absolute bottom-0 left-0 right-0 h-24 md:h-72 bg-(--secondary-background) z-0'></div>

                        {/* Project Cards Grid */}
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-12 gap-6 md:gap-14 relative z-10'>
                            {[
                                { image: "/Products/Product.jpg", title: "Lorem Tect" },
                                { image: "/Products/Product.jpg", title: "Lorem Tect" },
                                { image: "/Products/Product.jpg", title: "Lorem Tect" }
                            ].map((project, idx) => (
                                <div key={idx} className='flex flex-col'>
                                    {/* Image Card with Top Border */}
                                    <div className='relative overflow-hidden rounded-lg shadow-lg'>
                                        <div className='aspect-4/5 relative'>
                                            <Image src={project.image} alt={project.title} fill className='object-cover' />
                                        </div>
                                    </div>
                                    {/* Title on Dark Bar */}
                                    <div className='pt-6 pb-4'>
                                        <h3 className='text-lg md:text-xl font-bold text-(--text-white) text-center'>{project.title}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <FAQSection faqs={faqs} />
            </div>
        </>
    )
}

export default function ProductDetailPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
            <ProductDetailContent />
        </Suspense>
    );
}