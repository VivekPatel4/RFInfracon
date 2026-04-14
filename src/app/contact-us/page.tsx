import type { Metadata } from 'next'
import ContactClient from './ContactClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('contact-us')
    return constructMetadata(seo, {
        title: 'Contact Us | RFInfracon',
        description: 'Get in touch with us.',
    })
}

export default async function Page() {
    const seo = await GetSeoByPage('contact-us')
    return (
        <>
            <SEODataRenderer seo={seo} />
            <ContactClient />
        </>
    )
}
