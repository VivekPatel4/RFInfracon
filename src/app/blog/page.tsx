import type { Metadata } from 'next'
import BlogClient from './BlogClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import { Suspense } from 'react'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('blog')

    return constructMetadata(seo, {
        title: 'Blogs | RFInfracon',
        description: 'Insights & Industry Knowledge',
    })
}


export default function Page() {
    return (
        // <ComingSoon />
        <Suspense fallback={<div>Loading...</div>}>
            <BlogClient />
        </Suspense>
    )
}
