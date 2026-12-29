import type { Metadata } from "next";
import Banner from "@/components/ui/Banner";
import CallToActionSection from "@/components/Layout/CallToActionSection";
import { SERVICE_LOCATION } from "@/Constant/Data";
import { headerServiceLocations } from "@/Constant/HeaderNavData";
import ServiceLocationContent from "@/components/services/ServiceLocationContent";
import { GetSeoByPage } from "@/axios/AxiosConfig";
import { constructMetadata, getBreadcrumbStructuredData } from "@/utils/seo";
import SEODataRenderer from "@/components/SEO/SEODataRenderer";
import { breadCrumb } from "@/utils/utils";

type Props = {
  params: Promise<{ slug: string[] }>;
};

function findServiceLocation(slugParam: string[]) {
  const slugArray = Array.isArray(slugParam) ? slugParam : [slugParam];
  const currentSlug = slugArray[slugArray.length - 1];
  const currentLocation = slugArray.length > 1 ? slugArray[0] : null;

  if (currentLocation) {  
    const match = SERVICE_LOCATION.find(
      (item) =>
        item.slug === currentSlug &&
        item.location.toLowerCase() === currentLocation.toLowerCase(),
    );
    if (match) return match;
  }

  return SERVICE_LOCATION.find((item) => item.slug === currentSlug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const currentSlug = Array.isArray(slug) ? slug[slug.length - 1] : slug;

  // Find static data matching both location and slug
  const data = findServiceLocation(slug);

  // Fetch SEO from backend using the slug
  const seo = await GetSeoByPage(currentSlug);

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
    },
  });
}

export default async function ServiceLocationDetailPage({ params }: Props) {
  const slug = (await params).slug;
  const currentSlug = Array.isArray(slug) ? slug[slug.length - 1] : slug;

  const data = findServiceLocation(slug);
  const seo = await GetSeoByPage(currentSlug);

  // Find the matching dropdown title from header nav data for breadcrumb
  const headerEntry = headerServiceLocations.find(
    (item) => item.slug === currentSlug,
  );
  const breadcrumbTitle = headerEntry?.title || data?.hero?.title || currentSlug;

  if (!data) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Location Service Not Found</h1>
        <p>Slug: {currentSlug}</p>
      </main>
    );
  }

  const stripHtml = (html: string) =>
    html.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();

  const mehsanaServiceSchema =
    currentSlug === "industrial-shed-in-mehsana"
      ? {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Industrial Shed Construction in Mehsana",
          serviceType: "Industrial shed and PEB building construction",
          url: "https://www.rfinfra.com/service-location/gujarat/industrial-shed-in-mehsana",
          provider: {
            "@id": "https://www.rfinfra.com/#localbusiness",
          },
          areaServed: [
            { "@type": "Place", name: "Mehsana, Gujarat" },
            { "@type": "Place", name: "Mehsana GIDC, Gujarat" },
            { "@type": "Place", name: "Kadi, Gujarat" },
            { "@type": "Place", name: "Becharaji, Gujarat" },
            { "@type": "Place", name: "Visnagar, Gujarat" },
            { "@type": "Place", name: "Unjha, Gujarat" },
            { "@type": "Place", name: "Vijapur, Gujarat" },
            { "@type": "Place", name: "Vadnagar, Gujarat" },
          ],
          description:
            "Industrial shed manufacturer in Mehsana for factories and warehouses in Mehsana GIDC, Kadi and Becharaji. PEB design, fabrication and erection. Get a quote.",
        }
      : null;

  const faqs = (data.sections.find((s) => s.type === "faq")?.items ||
    []) as unknown as { question: string; answer: string }[];

  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: stripHtml(faq.answer),
            },
          })),
        }
      : null;

  const slugPath = Array.isArray(slug) ? slug.join("/") : slug;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.rfinfra.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Service Location",
        item: "https://www.rfinfra.com/service-location",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: breadcrumbTitle,
        item: `https://www.rfinfra.com/service-location/${slugPath}`,
      },
    ],
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <SEODataRenderer seo={seo} />
      {mehsanaServiceSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(mehsanaServiceSchema),
          }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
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
                breadcrumbTitle,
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
