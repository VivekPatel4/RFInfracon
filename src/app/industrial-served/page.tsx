import type { Metadata } from 'next'
import IndustrialServedHeroSection from '@/components/industrial-served/IndustrialServedHeroSection';
import IndustriesGridSection from '@/components/industrial-served/IndustriesGridSection';
import Achievements from '@/components/ui/Achievements';
import { GetSeoByPage } from '@/axios/AxiosConfig'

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
        <main className="flex min-h-screen flex-col items-center justify-between">
            <IndustrialServedHeroSection />
            <IndustriesGridSection />
            <Achievements
                stats={achievementStats}
                className='mb-16'
            />
        </main>
    );
}
