import { MetadataRoute } from 'next'

// const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.rfinfra.com'
const BASE_URL = 'https://www.rfinfra.com'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: [
                    // '/api/',
                    '/admin/',
                    '/login/',
                    '/thank-you',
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
