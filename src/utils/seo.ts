import type { Metadata } from 'next';

interface SeoData {
    page: string;
    title: string;
    description: string;
    keywords?: string;
    canonicalUrl?: string;
    robots?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    twitterCard?: string;
    structuredData?: string;
}

export function constructMetadata(seo: SeoData | null, defaults: Partial<Metadata> = {}): Metadata {
    if (!seo) {
        return {
            title: defaults.title || 'RFInfracon',
            description: defaults.description || 'Quality Construction & Engineering Services',
            ...defaults,
        };
    }

    const metadata: Metadata = {
        metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://www.rfinfra.com'),
        ...defaults,
        title: seo.title || (defaults.title as string),
        description: seo.description || (defaults.description as string),
        keywords: seo.keywords || (defaults.keywords as string),
        alternates: {
            canonical: seo.canonicalUrl || undefined,
            ...defaults.alternates
        },
        robots: seo.robots || (defaults.robots as any) || 'index, follow',
        openGraph: {
            title: seo.ogTitle || seo.title || (defaults.openGraph?.title as string),
            description: seo.ogDescription || seo.description || (defaults.openGraph?.description as string),
            images: seo.ogImage ? [{ url: seo.ogImage.startsWith('http') ? seo.ogImage : `${process.env.NEXT_PUBLIC_BASE_URL}${seo.ogImage}` }] : (defaults.openGraph?.images as any),
            type: 'website',
            ...defaults.openGraph
        },
        twitter: {
            card: (seo.twitterCard as any) || 'summary_large_image',
            title: seo.ogTitle || seo.title || (defaults.twitter?.title as string),
            description: seo.ogDescription || seo.description || (defaults.twitter?.description as string),
            images: seo.ogImage ? [seo.ogImage.startsWith('http') ? seo.ogImage : `${process.env.NEXT_PUBLIC_BASE_URL}${seo.ogImage}`] : (defaults.twitter?.images as any),
            ...defaults.twitter
        },
    };

    // If structured data exists, we can't easily put it in Metadata object
    // It's usually handled via a <script> tag in the page component
    
    return metadata;
}

export function getBreadcrumbStructuredData(items: { name: string; url: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };
}
