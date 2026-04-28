import type { Metadata } from 'next'
import ServiceClient from './ServiceClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('services')
    
    if (seo) {
        return constructMetadata(seo)
    }

    return constructMetadata(null, {
        title: 'Services | RFInfracon',
        description: 'Our Services',
    })
}

export default async function Page() {
    const seo = await GetSeoByPage('services')
    return (
        <>
            <SEODataRenderer seo={seo} />
            <ServiceClient />
        </>
    )
}
