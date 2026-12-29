'use client';
import Banner from '@/components/ui/Banner'
import { useAppSelector } from '@/store/hooks'
import { formatPhoneNumber } from '@/utils/utils';

const TermsConditionsClient = () => {
    const { contactInfo } = useAppSelector((state) => state.contactInfo);
    const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

    return (
        <main className="bg-white">
            {/* <Banner backgroundImage='/Blog/Banner2.svg' breadcrumb="TERMS & CONDITIONS" children={<h2>Terms & Conditions</h2>} /> */}
            <section className="py-16 md:py-20 mt-16 md:mt-28">
                <div className="container mx-auto px-4 md:px-10 max-w-screen-2xl ">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-(--text-secondary) mb-8">Terms & Conditions</h1>
                        <p className="text-(--text-muted) mb-8 leading-relaxed">
                            These Terms & Conditions govern your access to and use of the internet site and services presented by Ridhish Factory Infracon ("Company", "we", "our", "us"). By having access to this website or engaging in our services related to PEB steel buildings, industrial shed construction, warehouse construction, or turnkey industrial EPC projects, you agree to be bound by those terms.
                        </p>

                        <div className="space-y-8">
                            {/* Use of Website */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Use of Website</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    The content material available on this website is provided for informational purposes associated with commercial production, manufacturing unit setup, and PEB shape services. You agree now not to misuse the website, try unauthorized access, or use the content for unlawful purposes.
                                </p>
                            </div>

                            {/* Services & Project Engagement */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Services & Project Engagement</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    All services together with PEB steel buildings, manufacturing facility sheds, warehouses, civil construction, structural steel, approved drawings, specifications, and contracts.
                                </p>
                                <p className="text-(--text-muted) leading-relaxed">
                                    Website content does not represent a binding offer. Final scope, pricing, timelines, and duties are governed strictly via signed agreements.
                                </p>
                            </div>

                            {/* Accuracy of Information */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Accuracy of Information</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    While we ensure accuracy on this website (specifications, visuals, or descriptions), they can also change. Without notice, Infracon does not assure that all content is entire, modern, or free from mistakes.
                                </p>
                            </div>

                            {/* Intellectual Property */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Intellectual Property</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    All website content consisting of text, pics, photos, emblems, designs, and mission visuals is the intellectual property of Ridhish Factory Infracon unless otherwise stated. Unauthorized copying, duplication, or distribution is strictly prohibited.
                                </p>
                            </div>

                            {/* Third-Party Links */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Third-Party Links</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    This website may also contain hyperlinks to external or 0.33-party websites. We no longer manipulate or recommend the content material, policies, or practices of such websites and aren't answerable for any loss or damage arising from their use.
                                </p>
                            </div>

                            {/* Limitation of Liability */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Limitation of Liability</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    Ridhish Factory Infracon shall now not be liable for any direct, indirect, incidental, or consequential damages arising from:
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-(--text-muted)">
                                    <li>Use or inability to use this website</li>
                                    <li>Reliance on website records</li>
                                    <li>Delays, interruptions, or errors</li>
                                </ul>
                                <p className="text-(--text-muted) leading-relaxed">
                                    All construction and industrial execution dangers are ruled entirely by using challenge-specific contracts.
                                </p>
                            </div>

                            {/* Confidentiality */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Confidentiality</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    Any information shared through touch bureaucracy, enquiries, or assignment discussions may be treated as personal and used best for enterprise verbal exchange, estimation, or provider shipping purposes.
                                </p>
                                <p className="text-(--text-muted) leading-relaxed">
                                    fabrication, and prefab constructing solutions are furnished to:
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-(--text-muted)">
                                    <li>Formal undertaking discussions</li>
                                    <li>Site opinions</li>
                                </ul>
                            </div>

                            {/* Governing Law & Jurisdiction */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Governing Law & Jurisdiction</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    These Terms & Conditions shall be governed by and interpreted in accordance with the legal guidelines of India. Any disputes shall be subject to the jurisdiction of courts located in Ahmedabad, Gujarat.
                                </p>
                            </div>

                            {/* Modifications */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Modifications</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    Ridhish Factory Infracon reserves the right to adjust or replace these Terms & Conditions at any time without prior notice. Continued use of the website constitutes acceptance of the updated terms.
                                </p>
                            </div>

                            {/* Contact Information */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Contact Information</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    For questions associated with these Terms & Conditions or our industrial creation offerings, please contact:
                                </p>
                                <div className="text-(--text-secondary) font-medium">
                                    <p>Ridhish Factory Infracon</p>
                                    <p>{info?.address || "Ahmedabad, Gujarat"}</p>
                                    <p>Email: {info?.email || "info@rfinfra.com"}</p>
                                    <p>Phone: {formatPhoneNumber(info?.phoneNumber || "+91 8866 201 010")}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default TermsConditionsClient
