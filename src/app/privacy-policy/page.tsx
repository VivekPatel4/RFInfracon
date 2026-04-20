import type { Metadata } from 'next'
import PrivacyPolicyClient from './PrivacyPolicyClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('privacy-policy')

    if (seo) {
        return constructMetadata(seo)
    }

    return constructMetadata(null, {
        title: 'Privacy Policy | RFInfracon',
        description: 'Privacy Policy for RFInfracon',
    })
}

export default async function Page() {
    const seo = await GetSeoByPage('privacy-policy')
    return (
        <>
            <SEODataRenderer seo={seo} />
            <PrivacyPolicyClient />
        </>
    )
}