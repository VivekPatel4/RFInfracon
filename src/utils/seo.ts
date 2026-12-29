import type { Metadata } from 'next';

interface SeoData {
    page?: string;
    title?: string;
    description?: string;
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
    let rawTitle = seo?.title || (defaults.title as string) || 'PEB Manufacturer Gujarat | Warehouse & Industrial Experts';
    
    // Ensure the brand name is included if space permits without causing ugly truncation
    if (rawTitle && !rawTitle.includes('Ridhish Factory') && !rawTitle.includes('RFInfracon') && !rawTitle.includes('RF Infracon')) {
        if (rawTitle.length + ' | RF Infracon'.length <= 65) {
            rawTitle = `${rawTitle} | RF Infracon`;
        } else if (rawTitle.length + ' | Ridhish Factory Infracon'.length <= 65) {
            rawTitle = `${rawTitle} | Ridhish Factory Infracon`;
        }
        // If adding brand would cause title to exceed 65 chars, keep the high-value keyword title intact
    }
    
    // Format to optimal SEO title length
    let title = rawTitle;
    if (title.length > 65) {
        const trimmed = title.substring(0, 62);
        const lastSpace = trimmed.lastIndexOf(' ');
        title = (lastSpace > 45 ? trimmed.substring(0, lastSpace) : trimmed) + '...';
    }

    const description = seo?.description || (defaults.description as string) || "";

    const keywords = seo?.keywords || (defaults.keywords as string) || 'PEB construction, industrial shed, warehouse construction, turnkey EPC, steel structures, Gujarat';
    const canonical = seo?.canonicalUrl || (defaults.alternates?.canonical as string) || undefined;
    const robots = seo?.robots || (defaults.robots as string) || 'index, follow';
    const ogTitle = seo?.ogTitle || title;
    const ogDescription = seo?.ogDescription || description;
    const ogImages = defaults.openGraph?.images;
    const defaultOgUrl = Array.isArray(ogImages) && ogImages[0] && typeof ogImages[0] === 'object' && 'url' in ogImages[0] ? String(ogImages[0].url) : '/og-image.png';
    const ogImageRaw = seo?.ogImage || defaultOgUrl;
    const ogImage = ogImageRaw.startsWith('http') ? ogImageRaw : `https://www.rfinfra.com${ogImageRaw}`;
    const twitterCard = (seo?.twitterCard as 'summary' | 'summary_large_image' | 'app' | 'player') || 'summary_large_image';

    const metadata: Metadata = {
        metadataBase: new URL('https://www.rfinfra.com'),
        ...defaults,
        title,
        description,
        keywords,
        alternates: {
            canonical,
            ...defaults.alternates,
        },
        other: {
            title: title,
            ...defaults.other,
        } as unknown as Record<string, string | number | (string | number)[]>,
        robots,
        openGraph: {
            title: ogTitle,
            description: ogDescription,
            images: [{ url: ogImage, width: 1200, height: 630, alt: ogTitle }],
            type: 'website',
            siteName: 'Ridhish Factory Infracon',
            ...defaults.openGraph
        },
        twitter: {
            card: twitterCard,
            title: ogTitle,
            description: ogDescription,
            images: [ogImage],
            ...defaults.twitter
        },
    };
    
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
