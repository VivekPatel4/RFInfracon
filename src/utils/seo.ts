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
        metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://rfinfra.com'),
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        alternates: {
            canonical: seo.canonicalUrl || undefined,
        },
        robots: seo.robots || 'index, follow',
        openGraph: {
            title: seo.ogTitle || seo.title,
            description: seo.ogDescription || seo.description,
            images: seo.ogImage ? [{ url: seo.ogImage.startsWith('http') ? seo.ogImage : `${process.env.NEXT_PUBLIC_BASE_URL}${seo.ogImage}` }] : undefined,
            type: 'website',
        },
        twitter: {
            card: (seo.twitterCard as any) || 'summary_large_image',
            title: seo.ogTitle || seo.title,
            description: seo.ogDescription || seo.description,
            images: seo.ogImage ? [seo.ogImage.startsWith('http') ? seo.ogImage : `${process.env.NEXT_PUBLIC_BASE_URL}${seo.ogImage}`] : undefined,
        },
        ...defaults,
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
