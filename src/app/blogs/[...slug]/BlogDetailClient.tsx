"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiCalendar } from "react-icons/fi";
import { IoIosArrowRoundForward } from "react-icons/io";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Banner from "@/components/ui/Banner";
import FAQSection from "@/components/Layout/FAQSection";
import { getBlogById, getAllBlogs } from "@/axios/AxiosConfig";
import { BLOG_CATEGORY_LIST } from "@/Constant/Data";
import { getImages } from "@/utils/utils";

interface BlogDetailClientProps {
  initialBlog: any;
  slug: string | string[];
}

const BlogDetailClient = ({
  initialBlog,
  slug: slugParam,
}: BlogDetailClientProps) => {
  const router = useRouter();
  const [blog, setBlog] = useState<any>(initialBlog);
  const [loading, setLoading] = useState(!initialBlog);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchBlog = async () => {
      if (initialBlog) return;
      if (!slugParam) return;

      const identifier = Array.isArray(slugParam)
        ? slugParam[slugParam.length - 1]
        : slugParam;

      try {
        setLoading(true);
        const isId = /^[0-9a-fA-F]{24}$/.test(identifier);

        if (isId) {
          try {
            const response = await getBlogById(identifier);
            if (response.data?.data || response.data) {
              setBlog(response.data?.data || response.data);
              return;
            }
          } catch (e) {
            console.warn("Direct ID fetch failed, trying slug match...", e);
          }
        }

        const response = await getAllBlogs();
        const allBlogs = response.data?.data || [];

        const found = allBlogs.find((b: any) => {
          const blogSlug =
            b.slug ||
            b.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)+/g, "");
          return blogSlug === identifier;
        });

        if (found) {
          try {
            const detailResponse = await getBlogById(found._id);
            setBlog(detailResponse.data?.data || detailResponse.data);
          } catch {
            setBlog(found);
          }
        } else {
          setBlog(null);
        }
      } catch (error) {
        console.error("Error fetching blog:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slugParam, initialBlog]);

  if (loading) {
    return (
      <div className="animate-pulse w-full bg-(--bg-primary)">
        <div className="w-full h-80 md:h-96 bg-gray-200 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-12 bg-gray-300 rounded-lg" />
        </div>
        <div className="w-full max-w-screen-2xl mx-auto p-6 md:p-16">
          <div className="flex flex-col lg:flex-row gap-6 mb-8 lg:gap-10 lg:mb-20">
            <div className="w-full lg:flex-1 h-76 sm:h-100 md:h-120 bg-gray-200 rounded-3xl" />
            <div className="w-full lg:w-1/3 flex flex-col gap-8">
              <div className="bg-gray-100 p-8 rounded-3xl h-64">
                <div className="h-6 w-1/2 bg-gray-200 rounded mb-6" />
                <div className="space-y-4">
                  <div className="h-4 w-full bg-gray-200 rounded" />
                  <div className="h-4 w-5/6 bg-gray-200 rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl font-semibold">Blog not found</div>
      </div>
    );
  }

  const isAlternative = blog.formate?.toLowerCase() === "alternative";
  const isCard = blog.formate?.toLowerCase() === "card";
  const isCenter = blog.formate?.toLowerCase() === "center";
  const isCarousel = !isAlternative && !isCard && !isCenter;

  const mainImage = blog.blogImages?.[0]
    ? getImages(
      typeof blog.blogImages[0] === "object"
        ? blog.blogImages[0].url
        : blog.blogImages[0]
    )
    : "/Blog/BlogHeroImage.png";

  const formattedDate = new Date(
    blog?.date || blog?.createdAt,
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div>
      <Banner
        backgroundImage="/Blog/Banner2.svg"
        breadcrumb="Blog"
        startIcon={<FiCalendar />}
        description={formattedDate}
      >
        <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-tight text-(--text-white) break-words">
          {blog.title}
        </h1>
      </Banner>
      <div className="w-full max-w-screen-2xl mx-auto p-6 md:p-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Main Content Area */}
          <div className="w-full lg:flex-1 min-w-0 space-y-10">
            {isCarousel && (
              <div className="w-full aspect-[1200/760] rounded-3xl overflow-hidden shadow-sm relative bg-gray-100 group">
                {blog.blogImages && blog.blogImages.length > 0 ? (
                  <>
                    {blog.blogImages.map((img: any, index: number) => {
                      const imageUrl = typeof img === "object" ? img.url : img;
                      const imageAlt =
                        typeof img === "object"
                          ? img.imageAlt
                          : `Blog Image ${index + 1}`;
                      return (
                        <Image
                          key={index}
                          src={getImages(imageUrl)}
                          alt={imageAlt || blog.title}
                          fill
                          className={`object-cover transition-opacity duration-500 ${currentImageIndex === index ? "opacity-100" : "opacity-0"}`}
                          unoptimized
                        />
                      );
                    })}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex((prev) =>
                          prev === 0 ? blog.blogImages.length - 1 : prev - 1,
                        );
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 text-(--text-white) backdrop-blur-sm hover:bg-black/50 transition-all opacity-0 group-hover:opacity-100 z-20"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex(
                          (prev) => (prev + 1) % blog.blogImages.length,
                        );
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 text-(--text-white) backdrop-blur-sm hover:bg-black/50 transition-all opacity-0 group-hover:opacity-100 z-20"
                      aria-label="Next image"
                    >
                      <ChevronRight size={24} />
                    </button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                      {blog.blogImages.map((_: any, index: number) => (
                        <button
                          key={index}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex(index);
                          }}
                          className={`w-2.5 h-2.5 rounded-full shadow-sm transition-all duration-300 ${currentImageIndex === index
                              ? "bg-(--primary-foreground) scale-125"
                              : "bg-white/50 hover:bg-white/80"
                            }`}
                          aria-label={`Go to slide ${index + 1}`}
                        />
                      ))}
                    </div>
                  </>
                ) : (
                  <Image
                    src={mainImage}
                    alt={blog.blogImages?.[0]?.imageAlt || blog.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                )}
              </div>
            )}

            <div className="space-y-10 relative">
              <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none">
                <Image
                  src="/Blog/BDPBackground.png"
                  alt="background"
                  className="w-full h-full object-contain"
                  width={1000}
                  height={1000}
                />
              </div>

              {isAlternative && blog.items?.length > 0 && (
                <div className="space-y-16">
                  {blog.items.map((item: any, index: number) => (
                    <div
                      key={index}
                      className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""
                        }`}
                    >
                      {item.image && (
                        <div className="w-full aspect-[1200/760] lg:flex-1 relative rounded-2xl overflow-hidden shadow-sm bg-gray-100">
                          <Image
                            src={getImages(item.image)}
                            alt={item.imageAlt || `Section ${index + 1}`}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                      )}
                      <div className="flex-1">
                        <div
                          className="text-gray-600 font-opensans leading-relaxed text-base md:text-lg prose max-w-none"
                          dangerouslySetInnerHTML={{ __html: item.content }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {isCenter && blog.items?.length > 0 && (
                <div className="space-y-12">
                  {blog.items.map((item: any, index: number) => (
                    <div
                      key={index}
                      className="flex flex-col gap-6 items-center w-full"
                    >
                      {item.image && (
                        <div
                          className={`w-full relative rounded-2xl overflow-hidden shadow-sm bg-gray-100 ${index === 0
                              ? "aspect-[1200/760] max-w-4xl"
                              : "aspect-[1200/760] max-w-3xl"
                            }`}
                        >
                          <Image
                            src={getImages(item.image)}
                            alt={item.imageAlt || `Section ${index + 1}`}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                      )}
                      <div
                        className="w-full prose max-w-none text-gray-600 font-opensans leading-relaxed text-base md:text-lg"
                        dangerouslySetInnerHTML={{ __html: item.content }}
                      />
                    </div>
                  ))}
                </div>
              )}

              {isCard && blog.items?.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  {blog.items.map((item: any, index: number) => (
                    <div
                      key={index}
                      className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col"
                    >
                      {item.image && (
                        <div className="w-full aspect-[1200/760] relative bg-gray-100">
                          <Image
                            src={getImages(item.image)}
                            alt={item.imageAlt || `Card ${index + 1}`}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                      )}
                      <div className="p-6 md:p-8 flex-1">
                        <div
                          className="prose max-w-none text-gray-600 font-opensans leading-relaxed text-base"
                          dangerouslySetInnerHTML={{ __html: item.content }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {isCarousel && (
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-2">
                  <div
                    className="text-gray-600 font-opensans leading-relaxed text-base md:text-lg prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: blog.description }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Sticky Sidebar */}
          <div className="w-full lg:w-[360px] xl:w-[400px] flex flex-col gap-6 lg:sticky lg:top-40 self-start">
            <div className="bg-(--bg-tertiary) p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-6">Recent Articles</h3>
              <ul className="space-y-4">
                {blog.recentArticles && blog.recentArticles.length > 0 ? (
                  blog.recentArticles.map((item: any, i: number) => {
                    const itemSlug =
                      item.slug ||
                      item.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)+/g, "");
                    const catSlug = item.category
                      ? item.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")
                      : "all";
                    return (
                      <Link
                        key={i}
                        href={`/blogs/${catSlug}/${itemSlug}`}
                      >
                        <li className="flex font-opensans items-center gap-3 group cursor-pointer transition-colors hover:text-(--text-brand)">
                          <span>
                            <IoIosArrowRoundForward size={20} />
                          </span>
                          <span className="text-gray-600 font-medium group-hover:text-(--text-brand) transition-colors line-clamp-1">
                            {item.title}
                          </span>
                        </li>
                      </Link>
                    );
                  })
                ) : (
                  <p className="text-gray-500 text-sm">
                    No recent articles found.
                  </p>
                )}
              </ul>
            </div>

            <div className="bg-(--bg-tertiary) p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-6">Categories</h3>
              <div className="flex flex-wrap gap-3">
                {BLOG_CATEGORY_LIST.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      const url =
                        cat === "All"
                          ? "/blogs?scroll=true"
                          : `/blogs?category=${encodeURIComponent(cat)}&scroll=true`;
                      router.push(url);
                    }}
                    className="px-5 py-2.5 rounded-full font-opensans text-sm font-medium text-black border border-(--border-primary) cursor-pointer transition-all hover:bg-black hover:text-white inline-block"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {blog.faqs && blog.faqs.length > 0 && (
        <FAQSection faqs={blog.faqs} />
      )}
    </div>
  );
};

export default BlogDetailClient;
