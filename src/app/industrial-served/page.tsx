import type { Metadata } from 'next'
import IndustriesGridSection from '@/components/industrial-served/IndustriesGridSection';
import Achievements from '@/components/ui/Achievements';
import { GetSeoByPage } from '@/axios/AxiosConfig'
import ImageBanner from '@/components/ui/ImageBanner';
import ComingSoon from '@/components/Layout/coming-soon';

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('industrial-served') // or 'industries-served' depending on what user enters

    if (!seo) {
        return {
            title: 'Industries Served | RFInfracon',
            description: 'Industries We Serve',
        }
    }

    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
    }
}

export default function IndustrialServedPage() {
    const achievementStats = [
        { value: 8, label: 'Industries Served' },
        { value: 35, label: 'Projects Delivered' },
        { value: 85, label: 'Client Satisfaction' }
    ];

    return (
        // <main className="flex min-h-screen flex-col items-center justify-between">
        //     <ImageBanner
        //         backgroundImage="/industrial-served/hero-bg.png"
        //         breadcrumbText="INDUSTRIAL SERVED"
        //         description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium."
        //         children={<h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
        //             <span className="text-(--text-brand)">PEB <span className="text-(--text-white)">Solutions</span></span>
        //         </h1>}
        //     >
        //     </ImageBanner>
        //     <IndustriesGridSection />
        //     <Achievements
        //         stats={achievementStats}
        //         className='mb-16 w-full'
        //     />
        // </main>
        <ComingSoon />
    );
}
