interface SEODataRendererProps {
  seo: any;
}

export default function SEODataRenderer({ seo }: SEODataRendererProps) {
  if (!seo) return null;

  const structuredData = seo.structuredData;

  return (
    <>
      {seo.metaTags && <meta name="tags" content={seo.metaTags} />}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: typeof structuredData === 'string' ? structuredData : JSON.stringify(structuredData),
          }}
        />
      )}
    </>
  );
}
