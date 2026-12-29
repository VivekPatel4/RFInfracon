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
    '/peb-structure': '/services/pre-engineered-buildings',
    '/services/peb-steel-buildings': '/services/pre-engineered-buildings',
    '/industrial-served': '/industries-served',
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

    // 1. Landing Page Subdomains (pebgujarat.rfinfra.com, pebcompany.rfinfra.com)
    const isLandingHost = host && (
        host.includes('pebgujarat') || 
        host.includes('pebcompany')
    )

    if (isLandingHost) {
        // Block sitemap on landing subdomains (returns 404)
        if (pathname === '/sitemap.xml' || pathname === '/sitemap.ts') {
            return new NextResponse(null, { status: 404 })
        }

        // Disallow indexing and remove sitemap reference for ads landing page
        if (pathname === '/robots.txt') {
            return new NextResponse('User-agent: *\nDisallow: /\n', {
                status: 200,
                headers: { 'content-type': 'text/plain' },
            })
        }

        // Direct root request to appropriate landing page
        if (pathname === '/') {
            const targetPage = host.includes('pebgujarat') ? '/pebgujarat' : '/landing-page'
            return NextResponse.rewrite(new URL(targetPage, request.url))
        }

        // Redirect all other website pages on landing subdomain to main www domain (fixes GSC duplicate errors)
        const allowedLandingPaths = ['/pebgujarat', '/landing-page', '/thank-you']
        if (!allowedLandingPaths.some(p => pathname.startsWith(p))) {
            const targetUrl = new URL(pathname + (search || ''), 'https://www.rfinfra.com')
            return NextResponse.redirect(targetUrl, 301)
        }
    }

    // 2. Fix typo redirect (Point #37)
    // Ensures that 'ww.' typo redirects to 'www.' while allowing both apex and 'www' domains to work.
    if (host && host.startsWith('ww.')) {
        const url = request.nextUrl.clone()
        url.hostname = host.replace(/^ww\./, 'www.')
        return NextResponse.redirect(url, 301)
    }

    // Skip middleware for internal Next.js files and static assets (exclude sitemap/robots)
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api') ||
        pathname.startsWith('/favicon.ico') ||
        /\.(jpg|jpeg|png|gif|svg|ico|webp|css|js|woff|woff2|ttf|eot|mp4|webm)$/i.test(pathname)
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

    // Redirect any sub-paths under /industrial-served/ to /industries-served/
    if (normalizedPath.startsWith('/industrial-served/')) {
        const newPath = normalizedPath.replace('/industrial-served/', '/industries-served/')
        const targetUrl = new URL(newPath, request.url)
        targetUrl.search = search
        return NextResponse.redirect(targetUrl, 301)
    }

    // 3. Category SEO Redirects: /projects?category=... -> /projects/[category]/
    if (normalizedPath === '/projects' && search) {
        const categoryParam = request.nextUrl.searchParams.get('category')
        if (categoryParam) {
            const cleanCat = categoryParam.toLowerCase().replace(/[^a-z0-9]/g, '')
            const catRouteMap: Record<string, string> = {
                'pebbuilding': '/projects/peb-building/',
                'industrialshed': '/projects/industrial-shed/',
                'warehouse': '/projects/warehouse/',
                'turnkeyepc': '/projects/turnkey-epc/',
            }
            const target = catRouteMap[cleanCat]
            if (target) {
                return NextResponse.redirect(new URL(target, request.url), 301)
            }
        }
    }

    // 4. Fetch Active Redirects from Database (Point #36)
    try {
        // We fetch with a safe timeout to avoid slowing down requests
        const controller = new AbortController()
        const id = setTimeout(() => controller.abort(), 2500)

        const response = await fetch(`${API_URL}/api/v1/redirect/active`, {
            signal: controller.signal,
            next: { revalidate: 60 },
        })
        clearTimeout(id)

        if (response.ok) {
            const redirects: { fromUrl: string; toUrl: string; statusCode?: number }[] = await response.json()

            // Check if current path matches any "fromUrl"
            const matchingRedirect = redirects.find(
                (r) => r.fromUrl === pathname || r.fromUrl === pathname + '/'
            )

            if (matchingRedirect) {
                const targetUrl = new URL(matchingRedirect.toUrl, request.url)
                return NextResponse.redirect(targetUrl, matchingRedirect.statusCode || 301)
            }
        }
    } catch (error: any) {
        // If API fails or aborts, just continue to the original page
        if (error?.name !== 'AbortError') {
            console.error('Middleware redirect fetch failed:', error)
        }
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