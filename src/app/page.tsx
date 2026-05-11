import type { Metadata } from 'next'
import HomeClient from './HomeClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('home')

    return constructMetadata(seo, {
        verification: {
            google: "E26q2F39wN-nFVpICI74ZWsfgAuSyhnKWWoh0Q9_XwI"
        }
    })
}

export default async function Page() {
    const seo = await GetSeoByPage('home')
    
    return (
        <>
            <SEODataRenderer seo={seo} />
            <HomeClient />
        </>
    )
}

