import type { Metadata } from "next";
import Banner from "@/components/ui/Banner";
import CallToActionSection from "@/components/Layout/CallToActionSection";
import { SERVICE_LOCATION } from "@/Constant/Data";
import ServiceLocationContent from "@/components/services/ServiceLocationContent";
import { GetSeoByPage } from "@/axios/AxiosConfig";
import { constructMetadata } from "@/utils/seo";
import SEODataRenderer from "@/components/SEO/SEODataRenderer";
import { breadCrumb } from "@/utils/utils";

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const currentSlug = Array.isArray(slug) ? slug[slug.length - 1] : slug;

  // Fetch SEO from backend using the slug
  const seo = await GetSeoByPage(currentSlug);

  // Find static data for fallback titles
  const data = SERVICE_LOCATION.find((item) => item.slug === currentSlug);

  const locationImgUrl = data?.hero?.image;
  const ogImageUrl = locationImgUrl
    ? locationImgUrl.startsWith("http")
        ? locationImgUrl
        : `https://www.rfinfra.com${locationImgUrl}`
    : undefined;

  if (seo) {
    if (ogImageUrl) {
      seo.ogImage = seo.ogImage || ogImageUrl;
    }
    return constructMetadata(seo);
  }

  return constructMetadata(null, {
    title: data
      ? `${data.hero.title} | RFInfracon`
      : "Service Location | RFInfracon",
    description: data ? data.hero.subtitle : "Service Location details",
    openGraph: {
      images: ogImageUrl ? [{ url: ogImageUrl }] : undefined,
    }
  });
}

export default async function ServiceLocationDetailPage({ params }: Props) {
  const slug = (await params).slug;
  const currentSlug = Array.isArray(slug) ? slug[slug.length - 1] : slug;

  const data = SERVICE_LOCATION.find((item) => item.slug === currentSlug);
  const seo = await GetSeoByPage(currentSlug);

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
      <SEODataRenderer seo={seo} />
      <Banner
        breadcrumb="SERVICE LOCATION"
        backgroundImage="/Service/service-detail-hero-bg.png"
        children={
          <>
            <h1 className="text-2xl sm:text-4xl xl:text-5xl max-w-[90%] font-bold leading-tight mb-4 md:mb-5">
              <span className="text-(--text-white)">{data.hero.title}</span>
            </h1>
            <p className="text-base font-normal">
              {breadCrumb(
                data.hero.title,
                "/service-location",
                "Service Location",
              )}
            </p>
          </>
        }
      />

      <ServiceLocationContent data={data} />

      <CallToActionSection />
    </main>
  );
}
