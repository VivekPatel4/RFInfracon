import Image from 'next/image'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { Users, Ruler, Factory, ClipboardCheck, Construction, PackageCheck } from 'lucide-react'
import ImageBanner from '@/components/ui/ImageBanner'

import type { Metadata } from 'next'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import ComingSoon from '@/components/Layout/coming-soon'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('capabilities')

    if (!seo) {
        return {
            title: 'Capabilities | RFInfracon',
            description: 'Our Capabilities',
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
        // <div className="flex flex-col items-center justify-start w-full bg-(--bg-primary)">
        //     <ImageBanner
        //         backgroundImage="/capabilities/banner.png"
        //         breadcrumbText="KNOWLEDGE HUB"
        //         children={<h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
        //             <span className="text-(--text-brand)">Engineering Excellence</span> <span className="text-(--text-white)">at </span><br />
        //             <span className="text-(--text-white)">Every Stage</span>
        //         </h1>}
        //         description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium."
        //     />

        //     <div className="relative z-10 w-full bg-(--bg-quinary) mx-auto px-4 sm:px-6 lg:px-14 py-16 md:py-20 lg:py-20">
        //         <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center">

        //             {/* Title and Category Filters */}
        //             <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center w-full max-w-[92%]">
        //                 <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] text-text-primary text-center">
        //                     Integrated Construction Capabilities
        //                 </h2>
        //                 <p className="w-full lg:w-[60%] font-opensans text-center text-sm sm:text-base md:text-lg leading-relaxed text-text-primary">
        //                     Our in-house capabilities across the entire construction value chain ensure seamless project execution and consistent quality.
        //                 </p>
        //             </div>
        //         </div>
        //         <div className="space-y-10">
        //             {/* <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none">
        //                 <Image
        //                     src="/capabilities/background.png"
        //                     alt=""
        //                     className="w-full h-full object-contain"
        //                     width={1000}
        //                     height={1000}
        //                 />
        //             </div> */}
        //             <div className='flex justify-center'>
        //                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-screen-2xl gap-6 mt-16 relative">
        //                     {Array.from({ length: 5 }).map((_, i) => (
        //                         <Card
        //                             key={i}
        //                             title="Design & Engineering"
        //                             description="Our in-house design team uses advanced 3D modeling and structural analysis software to create optimized PEB solutions that meet exact specifications."
        //                             icon={
        //                                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        //                                     <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        //                                 </svg>
        //                             }
        //                             items={[
        //                                 "3D BIM Modeling (Tekla, AutoCAD)",
        //                                 "Structural Analysis (STAAD Pro)",
        //                                 "Connection Design & Detailing",
        //                                 "Shop Drawing Preparation",
        //                                 "Load Calculation & Optimization"
        //                             ]}
        //                         />
        //                     ))}
        //                 </div>
        //             </div>
        //         </div>
        //     </div>

        //     <div className="w-full flex flex-col items-center gap-12 md:gap-8 py-16">
        //         {/* Header */}
        //         <div className="flex flex-col items-center gap-4 text-center">
        //             <Badge text="Our Process" variant="neutral" className="font-opensans" />
        //             <h2 className="text-3xl md:text-4xl font-bold text-(--text-secondary)">
        //                 From Concept to Completion
        //             </h2>
        //             <p className="text-(--secondary-light) text-lg font-opensans">
        //                 End-to-end project execution with precision
        //             </p>
        //         </div>

        //         {/* Timeline Steps */}
        //         <div className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-12 md:gap-x-5 md:gap-y-12 relative px-4 md:px-10">

        //             <div className="md:hidden absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-red-100/50 z-0" />
        //             {[
        //                 {
        //                     step: '01',
        //                     title: 'CONSULTATION',
        //                     description: 'Understand requirements and site conditions',
        //                     icon: <Users className="w-10 h-10 text-(--bg-brand-alt)" />
        //                 },
        //                 {
        //                     step: '02',
        //                     title: 'Design',
        //                     description: 'Create optimized structural designs',
        //                     icon: <Ruler className="w-10 h-10 text-(--bg-brand-alt)" />
        //                 },
        //                 {
        //                     step: '03',
        //                     title: 'Fabrication',
        //                     description: 'Precision manufacturing in our facility',
        //                     icon: <Factory className="w-10 h-10 text-(--bg-brand-alt)" />
        //                 },
        //                 {
        //                     step: '04',
        //                     title: 'Quality Check',
        //                     description: 'Rigorous inspection before dispatch',
        //                     icon: <ClipboardCheck className="w-10 h-10 text-(--bg-brand-alt)" />
        //                 },
        //                 {
        //                     step: '05',
        //                     title: 'Erection',
        //                     description: 'On-site assembly by skilled teams',
        //                     icon: <Construction className="w-10 h-10 text-(--bg-brand-alt)" />
        //                 },
        //                 {
        //                     step: '06',
        //                     title: 'Handover',
        //                     description: 'Final inspection and documentation',
        //                     icon: <PackageCheck className="w-10 h-10 text-(--bg-brand-alt)" />
        //                 }
        //             ].map((item, index) => (
        //                 <div key={index} className="flex flex-col items-center text-center gap-4 flex-1 relative z-10 bg-(--bg-primary) md:bg-transparent px-3 py-5 w-full md:w-auto">
        //                     {index < 5 && (
        //                         <div className={`hidden md:block absolute top-[60px] left-1/2 w-[calc(100%+1.25rem)] h-0.5 bg-red-100/50 -z-10 ${index === 2 ? 'md:hidden lg:block' : ''}`} />
        //                     )}
        //                     <div className="w-20 h-20 bg-(--bg-brand-soft) border border-(--bg-brand-alt) flex items-center justify-center relative shadow-sm">
        //                         {item.icon}
        //                     </div>
        //                     <span className="text-lg font-medium text-(--text-secondary)">
        //                         {item.step}
        //                     </span>
        //                     <h3 className="text-lg font-bold text-(--text-secondary) uppercase">
        //                         {item.title}
        //                     </h3>
        //                     <p className="text-sm text-(--text-secondary) font-opensans max-w-[200px] md:max-w-[170px] line-clamp-3">
        //                         {item.description}
        //                     </p>
        //                 </div>
        //             ))}
        //         </div>
        //     </div>
        // </div >
        <ComingSoon />
    )
}

export default page