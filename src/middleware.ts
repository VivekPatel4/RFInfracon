import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://api.rfinfra.com'

// Static 301 Redirects for legacy SEO paths and shorthand links (Resolves Google Search Console 404s)
const STATIC_REDIRECTS: Record<string, string> = {
    '/service': '/services',
    '/contact': '/contact-us',
    '/about': '/about-us',
    '/project': '/projects',
    '/peb-plus': '/services/peb-plus',
    '/peb-structure': '/services/peb-steel-buildings',
    '/turnkey-projects': '/services/turnkey-industrial-epc-projects',
    '/peb-advanced-technology': '/services/peb-plus',
    '/&': '/',
    '/$': '/'
}

/**
 * Middleware handles:
 * 1. Dynamic redirects managed from Admin Panel (Point #36)
 * 2. Trailing slash consistency (Point #22)
 * 3. WWW to non-WWW redirect (Point #37)
 */
export async function middleware(request: NextRequest) {
    const { pathname, search } = request.nextUrl
    const { headers } = request
    const host = headers.get('host')

    // 1. Fix typo redirect (Point #37)
    // Ensures that 'ww.' typo redirects to 'www.' while allowing both apex and 'www' domains to work.
    if (host && host.startsWith('ww.')) {
        const url = request.nextUrl.clone()
        url.hostname = host.replace(/^ww\./, 'www.')
        return NextResponse.redirect(url, 301)
    }

    // Skip middleware for internal Next.js files and static assets
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api') ||
        pathname.startsWith('/favicon.ico') ||
        pathname.includes('.') // matches .jpg, .png, .svg, etc.
    ) {
        return NextResponse.next()
    }

    // 2. Static redirects for legacy SEO paths and typos (GSC 404s)
    const normalizedPath = pathname.length > 1 && pathname.endsWith('/') 
        ? pathname.slice(0, -1) 
        : pathname

    if (normalizedPath in STATIC_REDIRECTS) {
        const targetUrl = new URL(STATIC_REDIRECTS[normalizedPath], request.url)
        targetUrl.search = search
        return NextResponse.redirect(targetUrl, 301)
    }


    // 2. Fetch Active Redirects from Database (Point #36)
    try {
        // We fetch with a small timeout to avoid slowing down requests
        const controller = new AbortController()
        const id = setTimeout(() => controller.abort(), 1500)

        const response = await fetch(`${API_URL}/api/v1/redirect/active`, {
            signal: controller.signal,
            next: { revalidate: 300 } // Cache for 5 mins
        })
        clearTimeout(id)

        if (response.ok) {
            const redirects = await response.json()

            // Check if current path matches any "fromUrl"
            const matchingRedirect = redirects.find(
                (r: any) => r.fromUrl === pathname || r.fromUrl === pathname + '/'
            )

            if (matchingRedirect) {
                const targetUrl = new URL(matchingRedirect.toUrl, request.url)
                return NextResponse.redirect(targetUrl, matchingRedirect.statusCode || 301)
            }
        }
    } catch (error) {
        // If API fails, just continue to the original page
        console.error('Middleware redirect fetch failed:', error)
    }

    return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
}