"use client"
import { useParams } from 'next/navigation';
import ServiceDetailContentSection from '@/components/services/ServiceDetailContentSection';
import WhyChooseSection from '@/components/services/WhyChooseSection';
import CallToActionSection from '@/components/Layout/CallToActionSection';
import Banner from '@/components/ui/Banner';
import FAQSection from '@/components/Layout/FAQSection';
import { serviceData } from '@/Constant/Data';

export default function ServiceDetailPage() {
    const params = useParams();
    const slug = params.slug;
    const currentSlug = Array.isArray(slug) ? slug[0] : slug;

    const service = serviceData.find((item) => item.slug === currentSlug);

    if (!service) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center">
                <h1 className="text-2xl font-bold">Service Not Found</h1>
            </main>
        );
    }

    const images = service.image ? [service.image] : [];
    const benefits = service.features || [];

    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            <Banner breadcrumb='OUR SERVICES'
                children={<h1 className="text-2xl sm:text-4xl md:text-5xl max-w-[90%] md:max-w-[80%] lg:max-w-[60%] font-bold leading-tight mb-4 md:mb-5">
                    <span className="text-(--text-white)">{service.title}</span>
                </h1>}
                backgroundImage="/Service/service-detail-hero-bg.png" />

            <ServiceDetailContentSection
                serviceName={service.title}
                subTitle={service.subTitle}
                description={service.description}
                textDescription={service.textDescription}
                images={images}
                content={service.content}
            />

            {/* Why Choose Section */}
            {/* <WhyChooseSection
                serviceName={service.title}
                benefits={benefits}
            /> */}

            <FAQSection faqs={service.faq || []} />

            <CallToActionSection />
        </main>
    );
}
