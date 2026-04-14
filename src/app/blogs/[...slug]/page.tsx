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
                    const blogSlug = b.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)+/g, "");
                    return blogSlug === identifier;
                });
            }

            if (blog) {
                return constructMetadata(null, {
                    title: blog.title + " | RFInfracon",
                    description: blog.description?.replace(/<[^>]*>/g, '').substring(0, 160),
                });
            }
        } catch (error) {
            console.error("Metadata fetch error:", error);
        }
    }

    return constructMetadata(seo, {
        title: 'Blog Story | RFInfracon',
        description: 'Read our latest blog stories and industry insights.',
    });
}

import SEODataRenderer from '@/components/SEO/SEODataRenderer'

const Page = async ({ params }: PageProps) => {
    const { slug } = await params;
    const identifier = slug[slug.length - 1];
    const seo = await GetSeoByPage(identifier);
    
    return (
        <>
            <SEODataRenderer seo={seo} />
            <BlogDetailClient slug={slug} initialBlog={null} />
        </>
    );
};

export default Page;
