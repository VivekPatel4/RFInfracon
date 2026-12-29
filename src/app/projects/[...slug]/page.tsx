import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { getAllProjects, getProjectById, GetSeoByPage } from "@/axios/AxiosConfig";
import { findProjectBySlug, getProjectSlug, Project, getCategoryBySlug } from "@/utils/projectUtils";
import { constructMetadata } from "@/utils/seo";
import SEODataRenderer from "@/components/SEO/SEODataRenderer";
import ProjectDetailClient from "./ProjectDetailClient";
import ProjectClient from "../ProjectClient";

interface PageProps {
    params: Promise<{ slug: string[] }>;
}

async function fetchProjectData(identifier: string) {
    let project: Project | null = null;
    let allProjects: Project[] = [];

    try {
        const isId = /^[0-9a-fA-F]{24}$/.test(identifier);
        if (isId) {
            const detailRes = await getProjectById(identifier);
            project = detailRes.data?.data || detailRes.data || null;
        }

        const allRes = await getAllProjects();
        allProjects = allRes.data?.data || allRes.data || [];

        if (!project) {
            project = findProjectBySlug(allProjects, identifier) || null;
            if (project && project._id) {
                try {
                    const fullRes = await getProjectById(project._id);
                    project = fullRes.data?.data || fullRes.data || project;
                } catch {
                    // fallback to list item
                }
            }
        }
    } catch (error) {
        console.error("Error fetching project data:", error);
    }

    return { project, allProjects };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const identifier = slug[slug.length - 1];
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://api.rfinfra.com";

    // 1. Check if this is a Category SEO route
    const category = getCategoryBySlug(identifier);
    if (category) {
        const seo = (await GetSeoByPage(`projects-${category.slug}`)) || (await GetSeoByPage(category.slug));
        
        // Find if any project in this category has images
        const { allProjects } = await fetchProjectData("");
        const normalizeCat = (cat: string) => cat ? cat.toLowerCase().replace(/[^a-z0-9]/g, "") : "";
        const matchedProject = allProjects.find((p) => {
            const pCat = normalizeCat(p.category);
            const target = normalizeCat(category.slug);
            return (pCat === target || pCat.includes(target) || target.includes(pCat)) &&
                   p.projectImages && p.projectImages.length > 0;
        });

        const firstProjectImg = matchedProject?.projectImages?.[0];
        const categoryProjectImg = firstProjectImg
            ? firstProjectImg.startsWith("http")
                ? firstProjectImg
                : `${baseUrl}${firstProjectImg}`
            : undefined;

        const categoryImg = categoryProjectImg || (category.image.startsWith("http") ? category.image : `https://www.rfinfra.com${category.image}`);

        if (seo) {
            seo.ogImage = seo.ogImage || categoryImg;
            if (!seo.canonicalUrl) {
                seo.canonicalUrl = `https://www.rfinfra.com/projects/${category.slug}/`;
            }
            return constructMetadata(seo);
        }

        return constructMetadata({
            page: `projects-${category.slug}`,
            title: category.seoTitle,
            description: category.seoDescription,
            canonicalUrl: `https://www.rfinfra.com/projects/${category.slug}/`,
            ogTitle: category.seoTitle,
            ogDescription: category.seoDescription,
            ogImage: categoryImg,
        }, {
            alternates: {
                canonical: `https://www.rfinfra.com/projects/${category.slug}/`,
            },
        });
    }

    // 2. Project Detail route
    const { project } = await fetchProjectData(identifier);
    const seo = await GetSeoByPage(identifier);

    if (project) {
        const firstImg = project.projectImages?.[0];
        const ogImage = firstImg
            ? firstImg.startsWith("http")
                ? firstImg
                : `${baseUrl}${firstImg}`
            : undefined;

        const dynamicTitle = project.metaTitle || `${project.title} | RF Infra`;
        const dynamicDesc = project.metaDescription || `Explore RF Infra’s executed project ${project.title} in ${project.location || 'Gujarat'} with high-quality PEB steel fabrication and site execution.`;

        if (seo) {
            seo.title = seo.title || dynamicTitle;
            seo.description = seo.description || dynamicDesc;
            seo.ogTitle = seo.ogTitle || dynamicTitle;
            seo.ogDescription = seo.ogDescription || dynamicDesc;
            if (ogImage) {
                seo.ogImage = seo.ogImage || ogImage;
            }
            return constructMetadata(seo);
        }

        return constructMetadata({
            page: identifier,
            title: dynamicTitle,
            description: dynamicDesc,
            canonicalUrl: `https://www.rfinfra.com/projects/${getProjectSlug(project)}`,
            ogTitle: dynamicTitle,
            ogDescription: dynamicDesc,
            ogImage: ogImage,
        });
    }

    if (seo) {
        return constructMetadata(seo);
    }

    return constructMetadata(null, {
        title: 'Project Portfolio | RF Infracon',
        description: 'Explore our portfolio of industrial shed, factory, and PEB building projects across Gujarat.',
    });
}

export default async function Page({ params }: PageProps) {
    const { slug } = await params;
    const identifier = slug[slug.length - 1];

    // 1. Check if this is a Category SEO route
    const category = getCategoryBySlug(identifier);
    if (category) {
        const seo = (await GetSeoByPage(`projects-${category.slug}`)) || (await GetSeoByPage(category.slug));
        return (
            <>
                <SEODataRenderer seo={seo} />
                <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-500">Loading projects...</div>}>
                    <ProjectClient initialCategory={category.name} />
                </Suspense>
            </>
        );
    }

    // 2. Project Detail route
    const { project, allProjects } = await fetchProjectData(identifier);
    const seo = await GetSeoByPage(identifier);

    if (!project) {
        notFound();
    }

    const relatedProjects = allProjects.filter((p) => p._id !== project?._id).slice(0, 3);

    return (
        <>
            <SEODataRenderer seo={seo} />
            <ProjectDetailClient project={project} relatedProjects={relatedProjects} />
        </>
    );
}
