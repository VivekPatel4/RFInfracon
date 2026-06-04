import React from "react";

interface SEODataRendererProps {
  seo: any;
}

export default function SEODataRenderer({ seo }: SEODataRendererProps) {
  if (!seo) return null;

  // Use either the standard field names from the SEO model or the meta-prefixed names used in blogs
  const title = seo.title || seo.metaTitle;
  const description = seo.description || seo.metaDescription;
  const keywords = seo.keywords || seo.metaKeywords;
  const structuredData = seo.structuredData;

  return (
    <>
      {title && <meta name="title" content={title} />}
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {seo.metaTags && <meta name="tags" content={seo.metaTags} />}
      {structuredData && (
        <script
          type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: typeof structuredData === 'string' ? structuredData : JSON.stringify(structuredData) }}
        />
      )}
    </>
  );
}

