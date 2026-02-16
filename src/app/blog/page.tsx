import type { Metadata } from 'next'
import BlogClient from './BlogClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import ComingSoon from '@/components/Layout/coming-soon'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('blog')

    if (!seo) {
        return {
            title: 'Blog | RFInfracon',
            description: 'Insights & Industry Knowledge',
        }
    }

    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
    }
}

export default function Page() {
    return (
        // <ComingSoon />
        <BlogClient />
    )
}
