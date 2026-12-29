'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { FaExclamationCircle, FaHome, FaRedo } from 'react-icons/fa'

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        // Auto-reload on deployment chunk errors
        const msg = error?.message || '';
        const name = error?.name || '';
        if (
            /Loading chunk/i.test(msg) ||
            /ChunkLoadError/i.test(name) ||
            /Failed to fetch dynamically imported module/i.test(msg)
        ) {
            const lastReload = sessionStorage.getItem("chunk_reload_key");
            if (lastReload !== window.location.href) {
                sessionStorage.setItem("chunk_reload_key", window.location.href);
                window.location.reload();
                return;
            }
        }
        console.error(error)
    }, [error])

    return (
        <div className="min-h-[70vh] mt-40 flex flex-col items-center justify-center p-4 bg-(--bg-primary)">
            <div className="text-center space-y-6 max-w-2xl mx-auto animate-fadeInUp">
                <div className="relative flex justify-center items-center">
                    <h1 className="text-[120px] sm:text-[180px] leading-none font-bold text-(--primary-background) opacity-5 select-none font-play">
                        500
                    </h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <FaExclamationCircle className="text-5xl sm:text-6xl text-(--primary-background) animate-bounce" />
                    </div>
                </div>

                <div className="space-y-4 relative -top-8">
                    <h2 className="text-3xl sm:text-5xl font-bold text-(--text-primary) font-play">
                        Something went wrong!
                    </h2>

                    <p className="text-base sm:text-lg text-(--text-muted) font-opensans max-w-md mx-auto">
                        An unexpected error occurred. Our team has been notified and we're working to fix it.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                    <button
                        onClick={() => reset()}
                        className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-(--primary-background) text-(--text-white) font-bold uppercase rounded-lg hover:opacity-90 transition-all duration-300 transform hover:-translate-y-1 shadow-lg font-play"
                    >
                        <FaRedo />
                        Try Again
                    </button>
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-gray-800 text-(--text-white) font-bold uppercase rounded-lg hover:opacity-90 transition-all duration-300 transform hover:-translate-y-1 shadow-lg font-play"
                    >
                        <FaHome />
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    )
}
