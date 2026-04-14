import Script from 'next/script'

interface StructuredDataProps {
    data: Record<string, any> | Record<string, any>[]
}

/**
 * Component to inject JSON-LD structured data into the page.
 * Supports single schema or array of schemas.
 * Used for Organization, WebSite, BreadcrumbList, FAQ, Article, Service, LocalBusiness etc.
 */
export default function StructuredData({ data }: StructuredDataProps) {
    const schemas = Array.isArray(data) ? data : [data]

    return (
        <>
            {schemas.map((schema, index) => (
                <script
                    key={index}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(schema),
                    }}
                />
            ))}
        </>
    )
}
