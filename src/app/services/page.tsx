import type { Metadata } from 'next'
import ServiceClient from './ServiceClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import ComingSoon from '@/components/Layout/coming-soon'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('services')

    if (!seo) {
        return {
            title: 'Services | RFInfracon',
            description: 'Our Services',
        }
    }

    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
    }
}

export default function Page() {
    return <ServiceClient />
    // <ComingSoon />
}
