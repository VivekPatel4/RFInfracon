import type { Metadata } from 'next'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'
import PebGujaratClient from './pebgujarat-client'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await GetSeoByPage('pebgujarat')
  const ogImagePath = '/landing-page/a-Staircases-Platforms.png'
  const title = 'PEB Structure Manufacturer Company | RF Infracon'
  const description =
    'Looking for a PEB structure manufacturer company? RF Infracon provides PEB design, steel fabrication and turnkey construction for factories, warehouses and industrial sheds across Gujarat.'
  const canonicalUrl = 'https://pebgujarat.rfinfra.com/'

  const seoData = {
    ...seo,
    title: seo?.title || title,
    description: seo?.description || description,
    canonicalUrl: seo?.canonicalUrl || canonicalUrl,
    ogImage: ogImagePath,
  }

  return constructMetadata(seoData, {
    title: seoData.title,
    description: seoData.description,
    alternates: {
      canonical: seoData.canonicalUrl,
    },
    openGraph: {
      title: seoData.title,
      description: seoData.description,
      images: [
        {
          url: ogImagePath,
          width: 1200,
          height: 630,
          alt: 'PEB Structure Manufacturer Company | RF Infracon',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoData.title,
      description: seoData.description,
      images: [ogImagePath],
    },
  })
}

export default async function Page() {
  const seo = await GetSeoByPage('pebgujarat')
  const pageSeo = {
    title: 'PEB Structure Manufacturer Company | RF Infracon',
    description:
      'Looking for a PEB structure manufacturer company? RF Infracon provides PEB design, steel fabrication and turnkey construction for factories, warehouses and industrial sheds across Gujarat.',
    canonicalUrl: 'https://pebgujarat.rfinfra.com/',
    ...seo,
  }
  return (
    <>
      <SEODataRenderer seo={pageSeo} />
      <PebGujaratClient />
    </>
  )
}