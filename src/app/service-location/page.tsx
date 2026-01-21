import React from 'react'

import type { Metadata } from 'next'
import { GetSeoByPage } from '@/axios/AxiosConfig'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await GetSeoByPage('service-location')

  if (!seo) {
    return {
      title: 'Service Location | RFInfracon',
      description: 'Service Locations',
    }
  }

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  }
}

const page = () => {
  return (
    <div>Service Location</div>
  )
}

export default page