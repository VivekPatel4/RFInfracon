import type { Metadata } from 'next';
import { serviceData } from '@/Constant/Data';
import { GetSeoByPage } from '@/axios/AxiosConfig';
import { constructMetadata } from '@/utils/seo';
import ServiceDetailClient from './ServiceDetailClient';
import SEODataRenderer from '@/components/SEO/SEODataRenderer';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const canonicalUrl = `https://www.rfinfra.com/services/${slug}`;
    
    // Check for specific SEO by slug first, falling back to legacy slug if applicable
    const seo = (await GetSeoByPage(slug)) || (slug === 'pre-engineered-buildings' ? await GetSeoByPage('peb-steel-buildings') : null);
    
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
        if (!seo.canonicalUrl || (slug === 'pre-engineered-buildings' && seo.canonicalUrl.includes('peb-steel-buildings'))) {
            seo.canonicalUrl = canonicalUrl;
        }
        return constructMetadata(seo);
    }
    
    return constructMetadata(null, {
        title: service ? `${service.title} | RFInfracon` : 'Service Detail | RFInfracon',
        description: service ? service.description : 'Details about our services.',
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            images: ogImageUrl ? [{ url: ogImageUrl }] : undefined,
        }
    });
}

export default async function Page({ params }: PageProps) {
    const { slug } = await params;
    const service = serviceData.find((item) => item.slug === slug);
    const seo = (await GetSeoByPage(slug)) || (slug === 'pre-engineered-buildings' ? await GetSeoByPage('peb-steel-buildings') : null);

    return (
        <>
            <SEODataRenderer seo={seo} />
            <ServiceDetailClient service={service} />
        </>
    );
}
