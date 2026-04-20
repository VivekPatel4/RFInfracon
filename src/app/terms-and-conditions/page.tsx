import type { Metadata } from 'next'
import TermsConditionsClient from './TermsConditionsClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('terms-and-conditions')

    if (seo) {
        return constructMetadata(seo)
    }

    return constructMetadata(null, {
        title: 'Terms and Conditions | RFInfracon',
        description: 'Terms and Conditions for RFInfracon',
    })
}

export default async function Page() {
    const seo = await GetSeoByPage('terms-and-conditions')
    return (
        <>
            <SEODataRenderer seo={seo} />
            <TermsConditionsClient />
        </>
    )
}