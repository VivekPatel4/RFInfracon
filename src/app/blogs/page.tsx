import type { Metadata } from 'next'
import BlogClient from './BlogClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import ComingSoon from '@/components/Layout/coming-soon'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('blog')

    if (!seo) {
        return {
            title: 'Blogs | RFInfracon',
            description: 'Insights & Industry Knowledge',
        }
    }

    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
    }
}

import { Suspense } from 'react'

export default function Page() {
    return (
        // <ComingSoon />
        <Suspense fallback={<div>Loading...</div>}>
            <BlogClient />
        </Suspense>
    )
}
