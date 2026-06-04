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
    let rawTitle = seo?.title || (defaults.title as string) || 'PEB Manufacturer Gujarat | Warehouse & Industrial Experts';
    
    // Ensure the brand name "Ridhish Factory Infracon" is consistently included (Row 3 & Row 6)
    if (rawTitle && !rawTitle.includes('Ridhish Factory') && !rawTitle.includes('RFInfracon') && !rawTitle.includes('RF Infracon')) {
        rawTitle = `${rawTitle} | Ridhish Factory Infracon`;
    }
    
    // Format to optimal SEO title length
    const title = rawTitle.length > 65 ? rawTitle.substring(0, 62) + '...' : rawTitle;

    // Add USP differentiators: ISO-certified, 10+ yrs, 105+ completed projects (Row 4)
    let rawDescription = seo?.description || (defaults.description as string) || 'Top PEB manufacturer in Gujarat delivering industrial sheds, warehouses, and factories.';
    if (rawDescription && !rawDescription.includes('ISO') && !rawDescription.includes('10+')) {
        rawDescription = 'Ridhish Factory Infracon is an ISO-certified PEB manufacturer in Gujarat with 10+ years of experience and 105+ completed projects, delivering quality turnkey sheds & warehouses.';
    }
    const description = rawDescription;

    const keywords = seo?.keywords || (defaults.keywords as string) || 'PEB construction, industrial shed, warehouse construction, turnkey EPC, steel structures, Gujarat';
    const canonical = seo?.canonicalUrl || (defaults.alternates?.canonical as string) || undefined;
    const robots = seo?.robots || (defaults.robots as string) || 'index, follow';
    const ogTitle = seo?.ogTitle || title;
    const ogDescription = seo?.ogDescription || description;
    const ogImageRaw = seo?.ogImage || (defaults.openGraph?.images as any)?.[0]?.url || '/og-image.png';
    const ogImage = ogImageRaw.startsWith('http') ? ogImageRaw : `https://www.rfinfra.com${ogImageRaw}`;
    const twitterCard = (seo?.twitterCard as any) || 'summary_large_image';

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
        } as any,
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
