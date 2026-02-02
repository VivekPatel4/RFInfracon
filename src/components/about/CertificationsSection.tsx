import Link from "next/link";
import { FileText } from "lucide-react";

const CertificationsSection = () => {
    return (
        <section className="w-full py-12 md:py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <h2 className="text-3xl font-bold text-center mb-10 font-play text-(--text-secondary)">Certifications</h2>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                    <Link
                        suppressHydrationWarning
                        href="/About/RIDHISH FACTORY INFRACON PRIVATE LIMITED EMS.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-6 py-4 bg-(--bg-primary) border border-(--border-gray) rounded-xl hover:shadow-lg transition-all duration-300 group w-full sm:w-auto cursor-pointer"
                    >
                        <div className="p-3 bg-red-50 rounded-lg group-hover:bg-red-100 transition-colors">
                            <FileText className="w-6 h-6 text-(--text-brand)" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-(--text-secondary)">EMS Certificate</h3>
                            <p className="text-sm text-(--text-muted)">View Environmental Management System</p>
                        </div>
                    </Link>
                    <Link
                        suppressHydrationWarning
                        href="/About/RIDHISH FACTORY INFRACON PRIVATE LIMITED QMS.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-6 py-4 bg-(--bg-primary) border border-(--border-gray) rounded-xl hover:shadow-lg transition-all duration-300 group w-full sm:w-auto cursor-pointer"
                    >
                        <div className="p-3 bg-red-50 rounded-lg group-hover:bg-red-100 transition-colors">
                            <FileText className="w-6 h-6 text-(--text-brand)" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-(--text-secondary)">QMS Certificate</h3>
                            <p className="text-sm text-(--text-muted)">View Quality Management System</p>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default CertificationsSection;
