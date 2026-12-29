import type { Metadata } from "next";
import IndustriesGridSection from "@/components/industrial-served/IndustriesGridSection";
import Achievements from "@/components/ui/Achievements";
import { GetSeoByPage } from "@/axios/AxiosConfig";
import ImageBanner from "@/components/ui/ImageBanner";
import { constructMetadata } from "@/utils/seo";
import SEODataRenderer from "@/components/SEO/SEODataRenderer";

export async function generateMetadata(): Promise<Metadata> {
  const seo = (await GetSeoByPage("industries-served")) || (await GetSeoByPage("industrial-served"));
  const canonicalUrl = "https://www.rfinfra.com/industries-served";
  if (seo) {
    if (!seo.canonicalUrl || seo.canonicalUrl.includes("industrial-served")) {
      seo.canonicalUrl = canonicalUrl;
    }
  }
  return constructMetadata(seo, {
    title: "Industries Served | RFInfracon",
    description: "Industries We Serve",
    alternates: {
      canonical: canonicalUrl,
    },
  });
}

export default async function IndustrialServedPage() {
  const seo = (await GetSeoByPage("industries-served")) || (await GetSeoByPage("industrial-served"));
  const achievementStats = [
    { value: 30, label: "Industrial Construction Experience", className: "" },
    { value: 105, label: "Projects Executed", className: "xl:-mt-12" },
    { value: 35, label: "Industrial Facilities Supported", className: "xl:mt-12" },
    { value: 85, label: "Satisfied Clients", className: "" },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <SEODataRenderer seo={seo} />
      <ImageBanner
        backgroundImage="/industrial-served/hero-bg.png"
        breadcrumbText="INDUSTRIES SERVED"
        children={
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
            <span className="text-(--text-brand)">
              Industrial Infrastructure{" "}
              <span className="text-(--text-white)">Solutions for</span> <br />
              <span className="text-(--text-white)">
                Modern Manufacturing & Logistics
              </span>
            </span>
          </h1>
        }
      ></ImageBanner>
      <IndustriesGridSection />
      <Achievements stats={achievementStats} className="mb-16 w-full" />
    </main>
  );
}
