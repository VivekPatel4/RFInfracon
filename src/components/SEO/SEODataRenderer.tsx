import React from 'react';

interface SEODataRendererProps {
    seo: any;
}

export default function SEODataRenderer({ seo }: SEODataRendererProps) {
    if (!seo || !seo.structuredData) return null;

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: seo.structuredData }}
        />
    );
}
