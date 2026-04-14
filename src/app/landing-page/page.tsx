import type { Metadata } from 'next'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'
import LandingPageClient from './landing-page-client'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await GetSeoByPage('landing-page')
  return constructMetadata(seo, {
    title: 'Landing Page | RFInfracon',
    description: 'Industrial Construction Solutions',
  })
}

export default async function Page() {
    const seo = await GetSeoByPage('landing-page')
    return (
        <>
            <SEODataRenderer seo={seo} />
            <LandingPageClient />
        </>
    )
}