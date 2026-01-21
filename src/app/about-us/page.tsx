import type { Metadata } from 'next'
import AboutClient from './AboutClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('about-us')

    if (!seo) {
        return {
            title: 'About Us | RFInfracon',
            description: 'About RFInfracon',
        }
    }

    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
    }
}

export default function Page() {
    return <AboutClient />
}
