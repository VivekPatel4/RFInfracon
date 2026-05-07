import type { Metadata } from 'next';
import { getBlogById, getAllBlogs, GetSeoByPage } from "@/axios/AxiosConfig";
import BlogDetailClient from "./BlogDetailClient";
import { constructMetadata } from "@/utils/seo";

interface PageProps {
    params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const identifier = slug[slug.length - 1];

    // Try to get specific SEO for this slug first
    let seo = await GetSeoByPage(identifier);

    // If no specific SEO, try to fetch the blog to use its content
    if (!seo) {
        try {
            const isId = /^[0-9a-fA-F]{24}$/.test(identifier);
            let blog = null;

            if (isId) {
                const response = await getBlogById(identifier);
                blog = response.data?.data || response.data;
            } else {
                const response = await getAllBlogs();
                const allBlogs = response.data?.data || [];
                blog = allBlogs.find((b: any) => {
                    const blogSlug = b.slug || b.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)+/g, "");
                    return blogSlug === identifier;
                });
            }

            if (blog) {
                return constructMetadata({
                    page: identifier,
                    title: (blog.metaTitle || blog.title) + " | RF Infra",
                    description: blog.metaDescription || blog.description?.replace(/<[^>]*>/g, '').substring(0, 160),
                    keywords: (Array.isArray(blog.metaKeywords) ? blog.metaKeywords.join(', ') : blog.metaKeywords) || (Array.isArray(blog.focusKeywords) ? blog.focusKeywords.join(', ') : ''),
                    canonicalUrl: blog.canonicalUrl || undefined,
                    ogTitle: blog.ogTitle || undefined,
                    ogDescription: blog.ogDescription || undefined,
                });
            }
        } catch (error) {
            console.error("Metadata fetch error:", error);
        }
    }

    return constructMetadata(seo, {
        title: 'Blog Story | RF Infra',
        description: 'Read our latest blog stories and industry insights.',
    });
}

import SEODataRenderer from '@/components/SEO/SEODataRenderer'

const Page = async ({ params }: PageProps) => {
    const { slug } = await params;
    const identifier = slug[slug.length - 1];
    
    // Try to get specific SEO first
    let seo = await GetSeoByPage(identifier);
    let blog = null;

    try {
        const isId = /^[0-9a-fA-F]{24}$/.test(identifier);
        if (isId) {
            const response = await getBlogById(identifier);
            blog = response.data?.data || response.data;
        } else {
            const response = await getAllBlogs();
            const allBlogs = response.data?.data || [];
            const found = allBlogs.find((b: any) => {
                const blogSlug = b.slug || b.title
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/(^-|-$)+/g, "");
                return blogSlug === identifier;
            });

            if (found) {
                try {
                    const detailResponse = await getBlogById(found._id);
                    blog = detailResponse.data?.data || detailResponse.data;
                } catch {
                    blog = found;
                }
            }
        }
    } catch (error) {
        console.error("Blog page fetch error:", error);
    }

    // If no specific SEO, use blog SEO fields
    if (!seo && blog) {
        seo = {
            title: blog.metaTitle || blog.title,
            metaDescription: blog.metaDescription,
            metaKeywords: (Array.isArray(blog.metaKeywords) ? blog.metaKeywords.join(', ') : blog.metaKeywords) || (Array.isArray(blog.focusKeywords) ? blog.focusKeywords.join(', ') : ''),
            metaTags: blog.metaTags,
            canonicalUrl: blog.canonicalUrl || null,
            ogTitle: blog.ogTitle || null,
            ogDescription: blog.ogDescription || null,
            structuredData: blog.structuredData || null,
        };
    }

    return (
        <>
            <SEODataRenderer seo={seo} />
            <BlogDetailClient slug={slug} initialBlog={blog} />
        </>
    );
};

export default Page;
