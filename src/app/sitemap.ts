import { MetadataRoute } from "next";
import { serviceData, SERVICE_LOCATION } from "@/Constant/Data";

const BASE_URL = "https://www.rfinfra.com";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.rfinfra.com";

async function fetchBlogs() {
  try {
    const res = await fetch(
      `${API_URL}/api/v1/blog/get-all-blogs?isActive=true`,
      {
        next: { revalidate: 3600 },
      },
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data?.data || data || [];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // 1. Static pages based on Header/Footer navigation
  const staticPages = [
    {
      url: `${BASE_URL}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/about-us`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/products`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/blogs`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/industrial-served`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/capabilities`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/service-location`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/contact-us`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms-and-conditions`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    // { url: `${BASE_URL}/pebgujarat`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    // { url: `${BASE_URL}/landing-page`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    // { url: `${BASE_URL}/site-map`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 },
  ];

  // 2. Dynamic blog detail pages
  const blogs = await fetchBlogs();
  const blogPages = blogs.map((blog: any) => {
    const slug =
      blog.slug ||
      blog.title
        ?.toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
    const category = blog.category?.toLowerCase() || "all";
    return {
      url: `${BASE_URL}/blogs/${slug}`,
      lastModified: new Date(blog.updatedAt || blog.createdAt),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    };
  });

  // 3. Dynamic service detail pages from serviceData
  const servicePages = serviceData.map((service: any) => ({
    url: `${BASE_URL}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // 4. Dynamic service location detail pages from SERVICE_LOCATION
  const serviceLocationPages = SERVICE_LOCATION.map((item: any) => ({
    url: `${BASE_URL}/service-location/${item.location}/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...blogPages,
    ...servicePages,
    ...serviceLocationPages,
  ];
}
