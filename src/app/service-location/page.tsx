import type { Metadata } from 'next'
import { GetSeoByPage } from '@/axios/AxiosConfig'
import ServiceLocation from './ServiceLocation'
import { constructMetadata } from '@/utils/seo'
import SEODataRenderer from '@/components/SEO/SEODataRenderer'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await GetSeoByPage('service-location')
  
  if (seo) {
    return constructMetadata(seo)
  }

  return constructMetadata(null, {
    title: 'Service Location | RFInfracon',
    description: 'Service Locations',
  })
}

const Page = async () => {
    const seo = await GetSeoByPage('service-location')
    return (
        <>
            <SEODataRenderer seo={seo} />
            <ServiceLocation />
        </>
    )
}

export default Page