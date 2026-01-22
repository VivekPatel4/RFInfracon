import Link from 'next/link';
import { FaExclamationTriangle, FaHome, FaEnvelope } from 'react-icons/fa';

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 bg-(--bg-primary)">
            <div className="text-center space-y-6 max-w-2xl mx-auto animate-fadeInUp">

                {/* Large 404 Text with styling */}
                <div className="relative flex justify-center items-center">
                    <h1 className="text-[120px] sm:text-[180px] leading-none font-bold text-(--primary-background) opacity-5 select-none font-play">
                        404
                    </h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <FaExclamationTriangle className="text-5xl sm:text-6xl text-(--primary-background) animate-float-1" />
                    </div>
                </div>

                <div className="space-y-4 relative -top-8">
                    <h2 className="text-3xl sm:text-5xl font-bold text-(--text-primary) font-play">
                        Page Not Found
                    </h2>

                    <p className="text-base sm:text-lg text-(--text-muted) font-opensans max-w-md mx-auto">
                        We couldn't find the page you're looking for. It might have been removed, renamed, or is temporarily unavailable.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                    <Link
                        href="/"
                        suppressHydrationWarning
                        className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-(--button-bg-primary) text-(--text-white) font-bold uppercase rounded-lg hover:opacity-90 transition-all duration-300 transform hover:-translate-y-1 shadow-lg font-play"
                    >
                        <FaHome />
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
