import type { Metadata } from 'next'
import ProjectClient from './ProjectClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'
import { Suspense } from 'react'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('projects')
    return constructMetadata(seo, {
        title: 'Projects | RFInfracon',
        description: 'Our Projects',
    })
}

export default async function Page() {
    const seo = await GetSeoByPage('projects')
    return (
        <>
            <SEODataRenderer seo={seo} />
            <Suspense fallback={<div>Loading...</div>}>
                <ProjectClient />
            </Suspense>
        </>
    )
}
