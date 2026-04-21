import { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.rfinfra.com'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: [
                    '/',
                    '/services/',
                    '/products/',
                    '/industries/',
                    '/projects/',
                    '/service-location',
                    '/blogs/',
                    '/industrial-served/',
                    '/_next/',
                ],
                disallow: [
                    '/api/',
                    '/admin/',
                    '/login/',
                    '/checkout/',
                    '/cart/',
                    '/thank-you/',
                ],
            },
        ],
        sitemap: "https://www.rfinfra.com/sitemap.xml",
    }
}
