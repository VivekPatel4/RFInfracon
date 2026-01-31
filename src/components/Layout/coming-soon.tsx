
import Link from 'next/link';

export default function ComingSoon() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-black/90 text-white p-6">

            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-(--primary-background) opacity-10 blur-[100px] animate-float-1"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-(--primary-dark) opacity-10 blur-[120px] animate-float-2"></div>
                <div className="absolute top-[30%] right-[20%] w-[300px] h-[300px] rounded-full bg-(--bg-brand-soft) opacity-5 blur-[80px] animate-float-3"></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 max-w-4xl w-full text-center space-y-8">
                {/* Main Heading */}
                <div className="space-y-4 animate-fadeInUp delay-200">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-tight text-white">
                        Coming Soon
                    </h1>
                    <p className="text-lg md:text-2xl max-w-2xl mx-auto font-light">
                        We are building something extraordinary. Stay tuned for the future of infrastructure.
                    </p>
                </div>
                <div className="mt-12 animate-fadeIn delay-500">
                    <Link href="/" className="text-white hover:text-(--primary-background) transition-colors underline-offset-4 hover:underline text-sm">
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
