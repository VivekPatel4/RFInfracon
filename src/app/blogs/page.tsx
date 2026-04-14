import type { Metadata } from 'next'
import BlogClient from './BlogClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'
import { Suspense } from 'react'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('blog')
    return constructMetadata(seo, {
        title: 'Blogs | RFInfracon',
        description: 'Insights & Industry Knowledge',
    })
}

export default async function Page() {
    const seo = await GetSeoByPage('blog')
    return (
        <>
            <SEODataRenderer seo={seo} />
            <Suspense fallback={<div>Loading...</div>}>
                <BlogClient />
            </Suspense>
        </>
    )
}
