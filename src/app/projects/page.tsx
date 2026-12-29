import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import ProjectClient from './ProjectClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'
import { Suspense } from 'react'
import { getCategoryByName } from '@/utils/projectUtils'

interface PageProps {
    searchParams?: Promise<{ category?: string }>
}

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('projects')
    if (seo) {
        seo.ogImage = seo.ogImage || 'https://www.rfinfra.com/Projects/banner.png';
        return constructMetadata(seo);
    }
    return constructMetadata(null, {
        title: 'Industrial & PEB Construction Projects | RF Infracon',
        description: 'Explore RF Infracon portfolio of PEB steel buildings, manufacturing plants, industrial sheds, and turnkey infrastructure projects across Gujarat.',
        alternates: {
            canonical: 'https://www.rfinfra.com/projects',
        },
        openGraph: {
            images: [{ url: 'https://www.rfinfra.com/Projects/banner.png' }],
        },
    })
}

export default async function Page({ searchParams }: PageProps) {
    const params = searchParams ? await searchParams : undefined
    const categoryParam = params?.category

    if (categoryParam) {
        const cat = getCategoryByName(categoryParam)
        if (cat) {
            redirect(`/projects/${cat.slug}/`)
        }
    }

    const seo = await GetSeoByPage('projects')
    return (
        <>
            <SEODataRenderer seo={seo} />
            <Suspense fallback={<div>Loading...</div>}>
                <ProjectClient initialCategory="ALL" />
            </Suspense>
        </>
    )
}
