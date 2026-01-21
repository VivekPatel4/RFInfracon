import type { Metadata } from 'next'
import HomeClient from './HomeClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('home')

    if (!seo) {
        return {
            title: 'RFInfracon',
            description: 'RFInfracon Construction',
        }
    }

    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
    }
}

export default function Page() {
    return <HomeClient />
}
