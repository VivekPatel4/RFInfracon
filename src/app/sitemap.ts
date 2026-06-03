import { MetadataRoute } from "next";
import { serviceData, SERVICE_LOCATION } from "@/Constant/Data";

export const revalidate = 0;

const BASE_URL = "https://www.rfinfra.com";
const API_URL = process.env.NEXT_PUBLIC_BASE_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.rfinfra.com";

async function fetchBlogs() {
  const urlsToTry = [
    API_URL,
    "http://127.0.0.1:5000",
    "http://localhost:5000",
    "https://api.rfinfra.com"
  ];
  
  const uniqueUrls = Array.from(new Set(urlsToTry.filter(Boolean)));
  
  for (const url of uniqueUrls) {
    try {
      const res = await fetch(
        `${url}/api/v1/blog/get-all-blogs?isActive=true`,
        {
          cache: "no-store",
          signal: AbortSignal.timeout(5000),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const blogs = data?.data || data || [];
        if (Array.isArray(blogs) && blogs.length > 0) {
          return blogs;
        }
      } else {
        console.error(`sitemap.ts: fetch from ${url} returned status ${res.status}`);
      }
    } catch (error: any) {
      console.error(`sitemap.ts: failed to fetch from ${url}:`, error.message || error);
    }
  }
  
  return [];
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
