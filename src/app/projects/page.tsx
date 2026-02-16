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

export default function Page() {
    // return <ComingSoon />
   return <ProjectClient />
}
