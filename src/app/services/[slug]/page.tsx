import type { Metadata } from 'next';
import { serviceData } from '@/Constant/Data';
import { GetSeoByPage } from '@/axios/AxiosConfig';
import { constructMetadata } from '@/utils/seo';
import ServiceDetailClient from './ServiceDetailClient';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    
    // Check for specific SEO by slug first
    const seo = await GetSeoByPage(slug);
    
    // Fallback to service data
    const service = serviceData.find((item) => item.slug === slug);
    
    const serviceImgUrl = service?.image?.[0];
    const ogImageUrl = serviceImgUrl
        ? serviceImgUrl.startsWith("http")
            ? serviceImgUrl
            : `https://www.rfinfra.com${serviceImgUrl}`
        : undefined;

    if (seo) {
        if (ogImageUrl) {
            seo.ogImage = seo.ogImage || ogImageUrl;
        }
        return constructMetadata(seo);
    }
    
    return constructMetadata(null, {
        title: service ? `${service.title} | RFInfracon` : 'Service Detail | RFInfracon',
        description: service ? service.description : 'Details about our services.',
        openGraph: {
            images: ogImageUrl ? [{ url: ogImageUrl }] : undefined,
        }
    });
}

import SEODataRenderer from '@/components/SEO/SEODataRenderer';

export default async function Page({ params }: PageProps) {
    const { slug } = await params;
    const service = serviceData.find((item) => item.slug === slug);
    const seo = await GetSeoByPage(slug);

    return (
        <>
            <SEODataRenderer seo={seo} />
            <ServiceDetailClient service={service} />
        </>
    );
}
