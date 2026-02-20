import type { Metadata } from 'next'
import ProjectClient from './ProjectClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import ComingSoon from '@/components/Layout/coming-soon'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('projects')

    if (!seo) {
        return {
            title: 'Projects | RFInfracon',
            description: 'Our Projects',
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
    // return <ComingSoon />
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ProjectClient />
        </Suspense>
    )
}
