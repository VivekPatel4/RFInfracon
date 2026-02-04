import type { Metadata } from 'next'
import HomeClient from './HomeClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('home')

    if (!seo) {
        return {
            title: 'RFInfracon',
            description: 'RFInfracon Construction',
            verification: {
                google: "E26q2F39wN-nFVpICI74ZWsfgAuSyhnKWWoh0Q9_XwI"
            }
        }
    }

    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        verification: {
            google: "E26q2F39wN-nFVpICI74ZWsfgAuSyhnKWWoh0Q9_XwI"
        }
    }
}

export default function Page() {
    return <HomeClient />
}
