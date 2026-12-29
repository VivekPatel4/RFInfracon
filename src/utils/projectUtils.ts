export interface Project {
  _id: string;
  title: string;
  category: string;
  location: string;
  projectImages: string[];
  description: string;
  duration?: string;
  features?: string[];
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  [key: string]: unknown;
}

export function slugify(text: string): string {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[–—]/g, "-") // replace en/em dashes
    .replace(/[^a-z0-9]+/g, "-") // replace non-alphanumeric with hyphen
    .replace(/^-+|-+$/g, ""); // remove leading/trailing hyphens
}

/**
 * Returns the SEO-friendly slug for a project.
 * Priority:
 * 1. Explicit project.slug from DB/Admin panel (if present)
 * 2. Generated slug from title (+ location)
 */
export function getProjectSlug(project: Partial<Project>): string {
  if (project.slug && typeof project.slug === "string" && project.slug.trim() !== "") {
    return slugify(project.slug);
  }

  const titleSlug = slugify(project.title || "");
  const locationSlug = project.location ? slugify(project.location) : "";

  if (locationSlug && !titleSlug.includes(locationSlug)) {
    return `${titleSlug}-${locationSlug}`;
  }

  return titleSlug || project._id || "project";
}

/**
 * Resolves a project from a slug or ID from a list of projects.
 */
export function findProjectBySlug(projects: Project[], slug: string): Project | undefined {
  if (!slug || !projects || projects.length === 0) return undefined;

  const normalizedTarget = slugify(slug);

  // 1. Direct ID match
  const byId = projects.find((p) => p._id === slug);
  if (byId) return byId;

  // 2. Direct slug property match (DB / Admin panel slug)
  const byAdminSlug = projects.find(
    (p) => p.slug && slugify(p.slug) === normalizedTarget
  );
  if (byAdminSlug) return byAdminSlug;

  // 3. Slug variation match (e.g. trailing numbers or suffixes)
  const byNormalizedSlug = projects.find(
    (p) =>
      p.slug &&
      (slugify(p.slug).replace(/-\d+$/, "") === normalizedTarget ||
        normalizedTarget.replace(/-\d+$/, "") === slugify(p.slug))
  );
  if (byNormalizedSlug) return byNormalizedSlug;

  // 4. Generated slug match
  const byGeneratedSlug = projects.find(
    (p) => getProjectSlug(p) === normalizedTarget
  );
  if (byGeneratedSlug) return byGeneratedSlug;

  // 5. Title slug exact match
  const byTitleSlug = projects.find(
    (p) => slugify(p.title) === normalizedTarget
  );
  if (byTitleSlug) return byTitleSlug;

  // 6. Substring / fuzzy match
  const byFuzzy = projects.find((p) => {
    const pSlug = slugify(p.title);
    return (
      pSlug.includes(normalizedTarget) ||
      normalizedTarget.includes(pSlug) ||
      normalizedTarget.split("-").every((part) => pSlug.includes(part) || (p.location && slugify(p.location).includes(part)))
    );
  });

  return byFuzzy;
}

export interface ProjectCategory {
  name: string;
  slug: string;
  label: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  {
    name: "PEB BUILDING",
    slug: "peb-building",
    label: "PEB Building",
    seoTitle: "Pre-Engineered Building (PEB) Projects in Gujarat | RF Infracon",
    seoDescription: "Explore RF Infracon's executed Pre-Engineered Building (PEB) projects in Gujarat & India. High-quality steel structures, industrial factories, and fast execution.",
    image: "/Service/service-1.png",
  },
  {
    name: "INDUSTRIAL SHED",
    slug: "industrial-shed",
    label: "Industrial Shed",
    seoTitle: "Industrial Shed Construction Projects | RF Infracon",
    seoDescription: "View industrial shed construction projects by RF Infracon across Ahmedabad, Sanand, Vadodara, and Gujarat. Durable heavy steel fabrication and turnkey execution.",
    image: "/Service/service-2.png",
  },
  {
    name: "WAREHOUSE",
    slug: "warehouse",
    label: "Warehouse",
    seoTitle: "Industrial Warehouse & Logistics Storage Projects | RF Infracon",
    seoDescription: "Portfolio of modern warehouse construction, logistics parks, and cold storage facilities engineered and executed by RF Infracon.",
    image: "/Service/service-3.png",
  },
  {
    name: "Turnkey EPC",
    slug: "turnkey-epc",
    label: "Turnkey EPC",
    seoTitle: "Turnkey Industrial EPC & Infrastructure Projects | RF Infracon",
    seoDescription: "Complete turnkey industrial EPC projects executed by RF Infracon. End-to-end design, civil engineering, PEB fabrication, and on-time site handover.",
    image: "/Service/1770703231355-879201134.jpg",
  },
];

export function getCategoryBySlug(slug: string): ProjectCategory | undefined {
  if (!slug) return undefined;
  const clean = slug.toLowerCase().replace(/^\/+|\/+$/g, "");
  return PROJECT_CATEGORIES.find((c) => c.slug === clean);
}

export function getCategoryByName(name: string): ProjectCategory | undefined {
  if (!name) return undefined;
  const clean = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  return PROJECT_CATEGORIES.find(
    (c) => c.name.toLowerCase().replace(/[^a-z0-9]/g, "") === clean
  );
}

