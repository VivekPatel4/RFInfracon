import Button from '@/components/UI/Button'
import ImageBanner from '@/components/UI/ImageBanner'
import React from 'react'
import { IoIosArrowRoundForward } from 'react-icons/io'

const page = () => {
    return (
        <div>
            <ImageBanner
                backgroundImage="/Products/banner.png"
                breadcrumbText='OUR PRODUCTS'
                children={<h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight text-[var(--text-white)] mb-4 md:mb-6">
                    <span className="text-[var(--text-white)]">Comprehensive Industrial </span><br /><span className="text-[var(--text-brand)]">Construction Solutions</span>
                </h1>}
                description='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.'
            />

            <div className="w-full bg-[url('/Products/background.png')] bg-cover bg-center bg-no-repeat">
                <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-14 py-16 mb-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-10">
                        {[
                            {
                                title: "Primary Frames (Columns & Rafters)",
                                description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
                                image: "/Products/banner.png"
                            },
                            {
                                title: "Purlins & Girts",
                                description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
                                image: "/Products/banner.png"
                            },
                            {
                                title: "Roofing Sheets",
                                description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
                                image: "/Products/banner.png"
                            },
                            {
                                title: "Wall Cladding Panels",
                                description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
                                image: "/Products/banner.png"
                            },
                            {
                                title: "Mezzanine Floors",
                                description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
                                image: "/Products/banner.png"
                            },
                            {
                                title: "Steel Staircases & Platforms",
                                description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
                                image: "/Products/banner.png"
                            }
                        ].map((product, index) => (
                            <div className='relative'>
                                <div key={index} className="hover:ring-1 hover:ring-[var(--border-brand)] duration-300 bg-[var(--bg-primary)] rounded-xl overflow-hidden flex flex-col group h-full">
                                    <div className="h-64 overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="p-6 pb-5 text-center flex-grow flex flex-col items-center">
                                        <h3 className="text-xl font-bold mb-2 text-[var(--text-secondary)]">{product.title}</h3>
                                        <p className="text-[var(--text-muted)] text-sm mb-5 leading-relaxed line-clamp-2">
                                            {product.description}
                                        </p>
                                        <div className="mt-auto">
                                            <Button
                                                text='View More'
                                                className="mt-4 rounded-lg px-10"
                                                endIcon={<IoIosArrowRoundForward size={18} />}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-2 bg-[var(--bg-brand)]"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page