import React from 'react';

interface SEODataRendererProps {
    seo: any;
}

export default function SEODataRenderer({ seo }: SEODataRendererProps) {
    if (!seo) return null;

    return (
        <>
            {seo.metaDescription && <meta name="description" content={seo.metaDescription} />}
            {seo.metaKeywords && <meta name="keywords" content={seo.metaKeywords} />}
            {seo.metaTags && <meta name="tags" content={seo.metaTags} />}
            {seo.structuredData && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: seo.structuredData }}
                />
            )}
        </>
    );
}
