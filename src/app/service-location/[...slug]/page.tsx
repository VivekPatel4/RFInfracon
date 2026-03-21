"use client";
import { useParams } from "next/navigation";
import Banner from "@/components/ui/Banner";
import CallToActionSection from "@/components/Layout/CallToActionSection";
import { SERVICE_LOCATION } from "@/Constant/Data";
import ServiceLocationContent from "@/components/services/ServiceLocationContent";

export default function ServiceLocationDetailPage() {
  const params = useParams();
  const slug = params.slug;

  // The actual data slug is the last segment of the path
  const currentSlug = Array.isArray(slug) ? slug[slug.length - 1] : slug;

  const data = SERVICE_LOCATION.find((item) => item.slug === currentSlug);

  if (!data) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Location Service Not Found</h1>
        <p>Slug: {currentSlug}</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Banner
        breadcrumb="SERVICE LOCATION"
        children={data.hero.title}
        backgroundImage="/Service/service-detail-hero-bg.png"
      />

      <ServiceLocationContent data={data} />

      <CallToActionSection />
    </main>
  );
}
