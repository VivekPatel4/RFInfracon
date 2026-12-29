import { MetadataRoute } from "next";
import { serviceData, SERVICE_LOCATION } from "@/Constant/Data";
import { getProjectSlug, PROJECT_CATEGORIES } from "@/utils/projectUtils";

export const revalidate = 3600;

const BASE_URL = "https://www.rfinfra.com";
const API_URL =
  process.env.NEXT_PUBLIC_BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "https://api.rfinfra.com";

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

async function fetchProjects() {
  try {
    const res = await fetch(
      `${API_URL}/api/v1/project/get-all-projects?isActive=true`,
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
    },
    {
      url: `${BASE_URL}/about-us`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/products`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/blogs`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/industries-served`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/capabilities`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/service-location`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/contact-us`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/terms-and-conditions`,
      lastModified: new Date(),
    },
  ];

  // 2. Dynamic blog detail pages
  const blogs = await fetchBlogs();
  const blogPages = blogs.map((blog: { slug?: string; title?: string; updatedAt?: string; createdAt?: string }) => {
    const slug =
      blog.slug ||
      blog.title
        ?.toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
    return {
      url: `${BASE_URL}/blogs/${slug}`,
      lastModified: new Date(blog.updatedAt || blog.createdAt || Date.now()),
    };
  });

  // 3. Dynamic project detail pages
  const projects = await fetchProjects();
  const projectPages = projects.map((project: any) => {
    const slug = getProjectSlug(project);
    return {
      url: `${BASE_URL}/projects/${slug}`,
      lastModified: new Date(project.updatedAt || project.createdAt || Date.now()),
    };
  });

  // 3a. Project Category SEO pages
  const projectCategoryPages = PROJECT_CATEGORIES.map((cat) => ({
    url: `${BASE_URL}/projects/${cat.slug}`,
    lastModified: new Date(),
  }));

  // 4. Dynamic service detail pages from serviceData
  const servicePages = serviceData.map((service: { slug: string }) => ({
    url: `${BASE_URL}/services/${service.slug}`,
    lastModified: new Date(), 
  }));

  // 5. Dynamic service location detail pages from SERVICE_LOCATION
  const serviceLocationPages = SERVICE_LOCATION.map((item: { location: string; slug: string }) => ({
    url: `${BASE_URL}/service-location/${item.location}/${item.slug}`,
    lastModified: new Date(),
  }));

  return [
    ...staticPages,
    ...projectCategoryPages,
    ...blogPages,
    ...projectPages,
    ...servicePages,
    ...serviceLocationPages,
  ];
}
