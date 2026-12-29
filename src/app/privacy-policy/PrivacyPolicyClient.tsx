'use client';
import Banner from '@/components/ui/Banner'
import { useAppSelector } from '@/store/hooks'
import { formatPhoneNumber } from '@/utils/utils';

const PrivacyPolicyClient = () => {
    const { contactInfo } = useAppSelector((state) => state.contactInfo);
    const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

    return (
        <main className="bg-white">
            {/* <Banner backgroundImage='/Blog/Banner2.svg' breadcrumb="PRIVACY POLICY" children={<h2>Privacy Policy</h2>} /> */}
            <section className="py-16 md:py-20 mt-16 md:mt-28">
                <div className="container mx-auto px-4 md:px-10 max-w-screen-2xl">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-(--text-secondary) mb-8">Privacy Policy</h1>
                        <p className="text-(--text-muted) mb-8 leading-relaxed">
                            Ridhish Factory Infracon ("we,” "our,” "us") is committed to shielding the privacy of traffic, clients, and commercial enterprise partners who engage with our website and services. This Privacy Policy explains how we acquire, use, disclose, and protect records associated with our PEB metal homes, business shed production, warehouse production, and turnkey commercial EPC services.
                        </p>
                        <p className="text-(--text-muted) mb-8 leading-relaxed">
                            By using our website, you agree to the practices described in this coverage.
                        </p>

                        <div className="space-y-8">
                            {/* Information We Collect */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Information We Collect</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    We may also collect the following forms of facts when you visit our website or contact us:
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-(--text-muted)">
                                    <li>Name, telephone number, electronic mail address</li>
                                    <li>Company call, assignment region, and inquiry information</li>
                                    <li>Information submitted through contact paperwork or enquiry bureaucracy</li>
                                    <li>Technical records including IP addresses, browser kind, and tool facts</li>
                                </ul>
                                <p className="text-(--text-muted) leading-relaxed">
                                    We no longer gather touchy private statistics until voluntarily provided by the user.
                                </p>
                            </div>

                            {/* How We Use Your Information */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">How We Use Your Information</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    Information amassed is used to:
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-(--text-muted)">
                                    <li>Respond to enquiries associated with manufacturing facility setup, PEB systems, and industrial construction</li>
                                    <li>Provide quotations, consultations, and project-related communication</li>
                                    <li>Improve website performance, content, and consumer revenue in</li>
                                    <li>Comply with criminal, regulatory, or contractual responsibilities.</li>
                                </ul>
                                <p className="text-(--text-muted) leading-relaxed">
                                    We use this information strictly for enterprise communication and provider transport purposes.
                                </p>
                            </div>

                            {/* Cookies & Tracking Technologies */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Cookies & Tracking Technologies</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    Our website may use cookies and analytics equipment to understand vacationer conduct and enhance the website's overall performance. This equipment helps us analyze site visitors associated with industrial creation services in Ahmedabad and Gujarat.
                                </p>
                                <p className="text-(--text-muted) leading-relaxed">
                                    You can choose to turn off cookies through your browser settings.
                                </p>
                            </div>

                            {/* Data Sharing & Disclosure */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Data Sharing & Disclosure</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    We do not promote, hire, or alter private records.
                                </p>
                                <p className="text-(--text-muted) leading-relaxed">
                                    Information can be shared best with:
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-(--text-muted)">
                                    <li>Internal teams for mission coordination</li>
                                    <li>Trusted provider companies helping with website or communication structures</li>
                                    <li>Legal authorities, if required, under the relevant law</li>
                                </ul>
                                <p className="text-(--text-muted) leading-relaxed">
                                    All shared records are dealt with in confidence.
                                </p>
                            </div>

                            {/* Data Security */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Data Security</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    We put into effect affordable technical and organizational measures to guard records from unauthorized access, misuse, or disclosure. While no device is absolutely secure, we continuously work to shield consumer data.
                                </p>
                            </div>

                            {/* Third-Party Links */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Third-Party Links</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    Our website may also contain links to outside websites. We are not liable for the privacy practices or content of 1/3-party websites.
                                </p>
                            </div>

                            {/* Your Rights */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Your Rights</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    You can also request access to, correction, or deletion of your private information by contacting us. Requests may be handled in accordance with relevant safety laws.
                                </p>
                            </div>

                            {/* Policy Updates */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Policy Updates</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    This Privacy Policy can be updated periodically to reflect changes in legal necessities or commercial enterprise practices. Updates may be posted on this page.
                                </p>
                            </div>

                            {/* Contact Information */}
                            <div className="space-y-4">
                                <h2 className="text-2xl md:text-3xl font-bold text-(--text-secondary)">Contact Information</h2>
                                <p className="text-(--text-muted) leading-relaxed">
                                    For any questions regarding this Privacy Policy or records utilization, please contact:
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

export default PrivacyPolicyClient
