import Button from '@/components/ui/Button'
import ImageBanner from '@/components/ui/ImageBanner'
import Link from 'next/link'
import React from 'react'
import { IoIosArrowRoundForward } from 'react-icons/io'

import type { Metadata } from 'next'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import ComingSoon from '@/components/Layout/coming-soon'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('products')

    if (!seo) {
        return {
            title: 'Products | RFInfracon',
            description: 'Our Products',
        }
    }

    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
    }
}

const page = () => {
    return (
        // <div>
        //     <ImageBanner
        //         backgroundImage="/Products/banner.png"
        //         breadcrumbText='OUR PRODUCTS'
        //         children={<h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
        //             <span className="text-(--text-white)">Comprehensive Industrial </span><br /><span className="text-(--text-brand)">Construction Solutions</span>
        //         </h1>}
        //         description='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.'
        //     />

        //     <div className="w-full bg-[url('/Products/background.png')] bg-cover bg-center bg-no-repeat">
        //         <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-14 py-16">
        //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-10">
        //                 {[
        //                     {
        //                         id: 1,
        //                         title: "Primary Frames (Columns & Rafters)",
        //                         description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
        //                         image: "/Products/banner.png"
        //                     },
        //                     {
        //                         id: 2,
        //                         title: "Purlins & Girts",
        //                         description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
        //                         image: "/Products/banner.png"
        //                     },
        //                     {
        //                         id: 3,
        //                         title: "Roofing Sheets",
        //                         description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
        //                         image: "/Products/banner.png"
        //                     },
        //                     {
        //                         id: 4,
        //                         title: "Wall Cladding Panels",
        //                         description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
        //                         image: "/Products/banner.png"
        //                     },
        //                     {
        //                         id: 5,
        //                         title: "Mezzanine Floors",
        //                         description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
        //                         image: "/Products/banner.png"
        //                     },
        //                     {
        //                         id: 6,
        //                         title: "Steel Staircases & Platforms",
        //                         description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti.",
        //                         image: "/Products/banner.png"
        //                     }
        //                 ].map((product, index) => (
        //                     <div className='relative' key={index}>
        //                         <div key={index} className="hover:ring-1 hover:ring-(--border-brand) duration-300 bg-(--bg-primary) rounded-xl overflow-hidden flex flex-col group h-full">
        //                             <div className="h-64 overflow-hidden">
        //                                 <img
        //                                     src={product.image}
        //                                     alt={product.title}
        //                                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        //                                 />
        //                             </div>
        //                             <div className="p-6 pb-5 text-center grow flex flex-col items-center">
        //                                 <h3 className="text-xl font-bold mb-2 text-(--text-secondary)">{product.title}</h3>
        //                                 <p className="text-(--text-muted) text-sm sm:text-base lg:text-lg mb-5 leading-relaxed line-clamp-2">
        //                                     {product.description}
        //                                 </p>
        //                                 <div>
        //                                     <Link suppressHydrationWarning href={`/products/${product.id}`}>
        //                                         <Button
        //                                             text='View More'
        //                                             className="mt-4 rounded-lg px-10"
        //                                             endIcon={<IoIosArrowRoundForward size={18} />}
        //                                         />
        //                                     </Link>
        //                                 </div>
        //                             </div>
        //                         </div>
        //                         <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-2 bg-(--primary-background)"></div>
        //                     </div>
        //                 ))}
        //             </div>
        //         </div>
        //     </div>
        // </div>
        <ComingSoon />
    )
}

export default page