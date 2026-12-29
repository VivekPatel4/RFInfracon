"use client";
import Button from "@/components/ui/Button";
import ImageBanner from "@/components/ui/ImageBanner";
import Pagination from "@/components/ui/Pagination";
import { getAllBlogs } from "@/axios/AxiosConfig";
import { getImages, cleanBlogExcerpt } from "@/utils/utils";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation"; // Added hooks
import { useEffect, useState } from "react";
import { FiCalendar } from "react-icons/fi";
import { IoIosArrowRoundForward } from "react-icons/io";

interface BlogPost {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  image: string;
  imageAlt?: string;
  slug: string;
}

import { BLOG_CATEGORY_LIST } from "@/Constant/Data";

const categories = BLOG_CATEGORY_LIST;

type CategoryType = (typeof categories)[number];

const BlogSkeleton = () => {
  return (
    <div className="flex flex-col gap-5 rounded-xl items-center w-full bg-(--bg-primary) border-0 border-solid border-text-primary shadow-sm overflow-hidden animate-pulse">
      {/* Image Placeholder */}
      <div className="relative w-full aspect-398/260 bg-gray-200 "></div>

      {/* Content Placeholder */}
      <div className="flex flex-col gap-3 w-full px-5 pb-3">
        {/* Date Placeholder */}
        <div className="flex items-center gap-2 mt-2">
          <div className="w-4 h-4 bg-gray-200 rounded"></div>
          <div className="w-24 h-4 bg-gray-200 rounded"></div>
        </div>

        {/* Title Placeholder */}
        <div className="h-6 bg-gray-200 rounded w-3/4"></div>
        <div className="h-6 bg-gray-200 rounded w-1/2"></div>

        {/* Excerpt Placeholder */}
        <div className="space-y-2 w-full mt-2">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>

        {/* Button Placeholder */}
        <div className="w-16 h-8 bg-gray-200 rounded-lg mt-4 mb-2"></div>
      </div>
    </div>
  );
};

const BlogClient = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState<CategoryType>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  // Sync state with URL query parameters
  useEffect(() => {
    const category = searchParams.get("category");
    if (category && categories.includes(category as CategoryType)) {
      setSelectedCategory(category as CategoryType);
    } else {
      setSelectedCategory("All");
    }
  }, [searchParams]);

  // Smooth scroll to blog section when navigated from blog detail page
  useEffect(() => {
    if (searchParams.get("scroll") === "true") {
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        const section = document.getElementById("blog-section");
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await getAllBlogs();
        const posts = response.data.data || [];
        const mappedPosts: BlogPost[] = posts.map((post: any) => {
          let descriptionHtml = post.description || "";

          // Check if items array exists and has content
          if (
            post.items &&
            Array.isArray(post.items) &&
            post.items.length > 0
          ) {
            descriptionHtml = post.items[0].content;
          }
          // Fallback: Try to parse description if it looks like a JSON array string
          else if (
            typeof descriptionHtml === "string" &&
            descriptionHtml.trim().startsWith("[")
          ) {
            try {
              const parsed = JSON.parse(descriptionHtml);
              if (Array.isArray(parsed) && parsed.length > 0) {
                // Join all content parts or just take the first one
                descriptionHtml = parsed
                  .map((item: any) => item.content)
                  .join("");
              }
            } catch (e) {
              // If parsing fails, use original string
              console.warn("Failed to parse blog description JSON", e);
            }
          }

          return {
            id: post._id,
            title: post.title,
            description: descriptionHtml,
            date: new Date(post.date || post.createdAt).toLocaleDateString(
              "en-GB",
              {
                day: "numeric",
                month: "long",
                year: "numeric",
              },
            ),
            category: post.category,
            // Use image from items if available, otherwise fallback to blogImages or default
            image:
              post.items && post.items.length > 0 && post.items[0].image
                ? post.items[0].image
                : typeof post.blogImages?.[0] === "object"
                  ? post.blogImages[0].url
                  : post.blogImages?.[0] || "/Blog/BlogHeroImage.png",
            imageAlt:
              post.items && post.items.length > 0 && post.items[0].imageAlt
                ? post.items[0].imageAlt
                : typeof post.blogImages?.[0] === "object"
                  ? post.blogImages[0].imageAlt
                  : "",
            // Use slug from backend if available, otherwise generate from title
            slug:
              post.slug ||
              post.title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)+/g, ""),
          };
        });

        setBlogPosts(mappedPosts);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Filter posts based on selected category
  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter(
        (post) =>
          post.category === selectedCategory ||
          (selectedCategory === "Industrial Sheds" &&
            post.category === "Industrial Sheds") || // Exact match
          (selectedCategory === "Warehouse" && post.category === "WAREHOUSE"), // Handle potential case mismatch
      );

  const postsPerPage = 6;
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const handleCategoryChange = (category: CategoryType) => {
    setSelectedCategory(category);
    setCurrentPage(1);

    // Update URL query parameter
    if (category === "All") {
      router.push("/blogs", { scroll: false });
    } else {
      router.push(`/blogs?category=${encodeURIComponent(category)}`, {
        scroll: false,
      });
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleReadMore = (slug: string) => {
    router.push(`/blogs/${slug}`);
  };

  const currentPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage,
  );

  return (
    <div className="flex flex-col items-center justify-start w-full bg-(--bg-primary)">
      <ImageBanner
        backgroundImage="/Blog/BlogHeroImage.png"
        breadcrumbText="KNOWLEDGE HUB"
        children={
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
            <span className="text-(--text-white)">Insights & Industry </span>
            <br />
            <span className="text-(--text-brand)">Knowledge</span>
          </h1>
        }
        description="Expert insights, industry trends, and practical guidance on PEB buildings, industrial sheds, warehouse construction, and factory infrastructure."
      />

      <section id="blog-section" className="w-full bg-(--bg-primary) relative">
        {/* Background Decoration */}
        <div className="absolute right-0 bottom-0 w-70 sm:w-100 md:w-140 h-auto z-0">
          <Image
            src="/Blog/blogBackground.png"
            alt=""
            width={560}
            height={898}
            className="w-full h-auto"
          />
        </div>

        <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-14 py-16 md:py-20">
          <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center">
            {/* Title and Category Filters */}
            <div className="flex flex-col gap-6 md:gap-8 lg:gap-9 items-center w-full max-w-[92%]">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] text-text-primary text-center">
                Construction Insights & Guides
              </h2>

              {/* Category Filter Buttons */}
              <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 lg:gap-5 w-full">
                {categories.map((category) => (
                  <Button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    text={category}
                    className={`transition-all font-opensans text-lg rounded-3xl duration-300 py-1 px-4 md:px-7 uppercase tracking-wide ${selectedCategory === category
                        ? "bg-(--primary-background) text-(--text-white) hover:bg-(--primary-background) hover:text-(--text-white)"
                        : "text-(--text-secondary) hover:bg-(--primary-background) hover:text-(--text-white)"
                      }`}
                  />
                ))}
              </div>
            </div>

            {/* Blog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-9 lg:px-20 w-full">
              {loading ? (
                // Show skeletons while loading
                Array.from({ length: 6 }).map((_, index) => (
                  <BlogSkeleton key={index} />
                ))
              ) : currentPosts.length > 0 ? (
                currentPosts.map((post: any) => (
                  <article
                    key={post.id}
                    onClick={() => handleReadMore(post.slug)}
                    className="flex flex-col gap-5 rounded-xl items-center w-full bg-(--bg-primary) border-0 border-solid border-text-primary shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    {/* Blog Post Image */}
                    <div className="relative w-full aspect-398/260 rounded-t-[20px] overflow-hidden">
                      <Image
                        src={getImages(post.image)}
                        alt={post.imageAlt || post.title}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4 z-10">
                        <span className="text-xs leading-tight text-(--text-white)  bg-(--primary-background) rounded-xl px-5 py-1">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    {/* Blog Post Content */}
                    <div className="flex flex-col gap-3 w-full px-5 pb-3">
                      {/* Date */}
                      <div className="flex items-center gap-2">
                        <FiCalendar />
                        <span className="font-opensans leading-relaxed text-text-muted ">
                          {post.date || post.createdAt}
                        </span>
                      </div>

                      {/* Title */}
                      <Link
                        href={`/blogs/${post.slug}`}
                        suppressHydrationWarning
                        onClick={(e) => {
                          if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)
                            return;
                          window.scrollTo({
                            top: 0,
                            behavior: "smooth",
                          });
                        }}
                      >
                        <h3 className="text-lg font-bold leading-normal line-clamp-2 hover:text-(--text-brand) cursor-pointer">
                          {post.title}
                        </h3>
                      </Link>

                      {/* Content */}
                      <div className="flex flex-col gap-0 items-start w-full">
                        <div
                          className="font-opensans leading-[1.4] text-text-primary w-full line-clamp-3"
                          dangerouslySetInnerHTML={{ __html: cleanBlogExcerpt(post.description) }}
                        />
                        <Link
                          href={`/blogs/${post.slug}`}
                          suppressHydrationWarning
                          onClick={(e) => {
                            if (
                              e.ctrlKey ||
                              e.metaKey ||
                              e.shiftKey ||
                              e.altKey
                            )
                              return;
                            window.scrollTo({
                              top: 0,
                              behavior: "smooth",
                            });
                          }}
                        >
                          <Button
                            onClick={() => handleReadMore(post.slug)}
                            className="mt-4 rounded-lg px-10 cursor-pointer hover:bg-(--text-brand) hover:text-(--text-white) outline-none focus:ring-0"
                            endIcon={<IoIosArrowRoundForward size={18} />}
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="col-span-full text-center py-20 text-gray-500">
                  <p>No blogs found in this category.</p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div>
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  showPrevNext={true}
                  showFirstLast={false}
                  maxVisiblePages={5}
                  className="justify-center"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogClient;
