import type { Metadata } from 'next'
import AboutClient from './AboutClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('about-us')
    return constructMetadata(seo, {
        title: 'About Us | RFInfracon',
        description: 'About RFInfracon',
    })
}

export default async function Page() {
    const seo = await GetSeoByPage('about-us')
    return (
        <>
            <SEODataRenderer seo={seo} />
            <AboutClient />
        </>
    )
}
