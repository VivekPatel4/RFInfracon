import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://api.rfinfra.com'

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