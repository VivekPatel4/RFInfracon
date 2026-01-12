"use client"
import Button from '@/components/UI/Button'
import ImageBanner from '@/components/UI/ImageBanner'
import Pagination from '@/components/UI/Pagination'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { IoIosArrowRoundForward } from 'react-icons/io'

interface BlogPost {
  id: number
  title: string
  excerpt: string
  date: string
  category: string
  image: string
  slug: string
}

type CategoryType = 'All' | 'PEB' | 'Industrial Sheds' | 'Warehouse' | 'Turnkey EPC'

const page = () => {

  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All')
  const [currentPage, setCurrentPage] = useState(1)

  // Mock blog posts data
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'PEB vs Conventional Construction: Which is Right for ...',
      excerpt: 'A comprehensive comparison of Pre-Engineered Buildings and conventional construction methods, covering cost, time, and quality factors.',
      date: '15 December 2025',
      category: 'PEB',
      image: '/Blog/BlogHeroImage.png',
      slug: 'peb-vs-conventional-construction'
    },
    {
      id: 2,
      title: 'PEB vs Conventional Construction: Which is Right for ...',
      excerpt: 'A comprehensive comparison of Pre-Engineered Buildings and conventional construction methods, covering cost, time, and quality factors.',
      date: '15 December 2025',
      category: 'PEB',
      image: '/Blog/BlogHeroImage.png',
      slug: 'peb-vs-conventional-construction-2'
    },
    {
      id: 3,
      title: 'PEB vs Conventional Construction: Which is Right for ...',
      excerpt: 'A comprehensive comparison of Pre-Engineered Buildings and conventional construction methods, covering cost, time, and quality factors.',
      date: '15 December 2025',
      category: 'PEB',
      image: '/Blog/BlogHeroImage.png',
      slug: 'peb-vs-conventional-construction-3'
    },
    {
      id: 4,
      title: 'PEB vs Conventional Construction: Which is Right for ...',
      excerpt: 'A comprehensive comparison of Pre-Engineered Buildings and conventional construction methods, covering cost, time, and quality factors.',
      date: '15 December 2025',
      category: 'PEB',
      image: '/Blog/BlogHeroImage.png',
      slug: 'peb-vs-conventional-construction-4'
    },
    {
      id: 5,
      title: 'PEB vs Conventional Construction: Which is Right for ...',
      excerpt: 'A comprehensive comparison of Pre-Engineered Buildings and conventional construction methods, covering cost, time, and quality factors.',
      date: '15 December 2025',
      category: 'PEB',
      image: '/Blog/BlogHeroImage.png',
      slug: 'peb-vs-conventional-construction-5'
    },
    {
      id: 6,
      title: 'PEB vs Conventional Construction: Which is Right for ...',
      excerpt: 'A comprehensive comparison of Pre-Engineered Buildings and conventional construction methods, covering cost, time, and quality factors.',
      date: '15 December 2025',
      category: 'PEB',
      image: '/Blog/BlogHeroImage.png',
      slug: 'peb-vs-conventional-construction-6'
    }
  ]

  const categories: CategoryType[] = ['All', 'PEB', 'Industrial Sheds', 'Warehouse', 'Turnkey EPC']

  const postsPerPage = 6
  const totalPages = Math.ceil(blogPosts.length / postsPerPage)

  const handleCategoryChange = (category: CategoryType) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleReadMore = (slug: string) => {
    console.log('Navigate to:', slug)
  }

  // Newsletter subscription
  const [email, setEmail] = useState('')

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Newsletter subscription:', email)
    setEmail('')
  }

  const currentPosts = blogPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  )

  return (
    <div className="flex flex-col items-center justify-start w-full shadow-[25px_30px_100px_#664a3f3f] bg-[var(--bg-primary)]">
      <ImageBanner
        backgroundImage="/Blog/BlogHeroImage.png"
        breadcrumbText="KNOWLEDGE HUB"
        children={<h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight text-[var(--text-white)] mb-4 md:mb-6">
          <span className="text-[var(--text-white)]">Insights & Industry </span><br />
          <span className="text-[var(--text-brand)]">Knowledge</span>
        </h1>}
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      />

      <section className="w-full bg-[var(--bg-primary)] relative">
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

        <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-14 py-16 md:py-20 lg:py-20">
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
                    text_font_size={category === 'All' ? "text-lg" : "text-lg"}
                    text_font_family={category === 'All' ? "Roboto" : "Play"}
                    text_font_weight="font-normal"
                    text_line_height="leading-loose"
                    text_color="text-text-primary"
                    border_border_radius="rounded-xl"
                    border_border=""
                    className={"transition-all border-[0.3px] border-[#00000099] duration-200 py-1 px-6 text-lg rounded-3xl"}
                  />
                ))}
              </div>
            </div>

            {/* Blog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-9 lg:px-20">
              {currentPosts.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col gap-5 rounded-xl items-center w-full bg-[var(--bg-primary)] border-0 border-solid border-text-primary shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  {/* Blog Post Image */}
                  <div className="relative w-full aspect-[398/260] rounded-t-[20px] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="text-xs font-normal leading-tight text-[var(--text-white)]  bg-[var(--primary-background)] rounded-xl px-5 py-1">
                        PEB
                      </span>
                    </div>
                  </div>

                  {/* Blog Post Content */}
                  <div className="flex flex-col gap-3 w-full px-5 pb-3">
                    {/* Date */}
                    <div className="flex items-center gap-2">
                      <Image
                        src="/images/img_uil_calender.svg"
                        alt=""
                        width={20}
                        height={20}
                        className="w-5 h-5"
                      />
                      <span className="text-lg font-normal leading-relaxed text-text-muted ">
                        {post.date}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold leading-normal text-text-primary ">
                      {post.title}
                    </h3>

                    {/* Content */}
                    <div className="flex flex-col gap-0 items-start w-full">
                      <p className="text-lg font-normal leading-[1.4] text-text-primary  w-full">
                        {post.excerpt}
                      </p>

                      <Link href={`/blog/${post.id}`}>
                        <Button
                          onClick={() => handleReadMore(post.slug)}
                          className="mt-4 rounded-lg px-10"
                          endIcon={<IoIosArrowRoundForward size={18} />}
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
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
          </div>
        </div>
      </section>
    </div >
  )
}

export default page