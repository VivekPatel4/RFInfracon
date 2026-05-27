import { MetadataRoute } from 'next'

// const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.rfinfra.com'
const BASE_URL = 'https://www.rfinfra.com'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: [
                    '/',
                    '/sitemap.xml',
                    '/llms.txt',
                    '/robots.txt',
                    '/services/',
                    '/service-location/',
                    '/products/',
                    '/industrial-served/',
                    '/capabilities/',
                    '/projects/',
                    '/blogs/',
                    '/contact-us/',
                    '/_next/',
                    '/next/',
                    '/assets/',
                    '/images/',
                    '/uploads/',
                ],
                disallow: [
                    // '/api/',
                    '/admin/',
                    '/login/',
                    '/?search=',
                    '/?filter=',
                    '/?sort=',
                    '/?page=',
                    '/*?utm',
                ],
            },
        ],
        sitemap: `${BASE_URL}/sitemap.xml\nllms.txt: ${BASE_URL}/llms.txt`,
    }
}
