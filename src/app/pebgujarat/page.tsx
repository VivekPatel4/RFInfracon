import type { Metadata } from 'next'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'
import PebGujaratClient from './pebgujarat-client'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await GetSeoByPage('pebgujarat')
  return constructMetadata(seo, {
    title: 'PEB Gujarat | RFInfracon',
    description: 'PEB Structures in Gujarat',
  })
}

export default async function Page() {
    const seo = await GetSeoByPage('pebgujarat')
    return (
        <>
            <SEODataRenderer seo={seo} />
            <PebGujaratClient />
        </>
    )
}