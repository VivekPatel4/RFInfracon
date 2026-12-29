"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import ImageBanner from "@/components/ui/ImageBanner";
import Button from "@/components/ui/Button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchProjects } from "@/store/Slice/projectSlice";
import { getImages } from "@/utils/utils";
import { getProjectSlug } from "@/utils/projectUtils";
import { HiOutlineLocationMarker, HiArrowRight } from "react-icons/hi";

const isVideoUrl = (url: string) => {
  if (!url) return false;
  const cleanUrl = url.split("?")[0].toLowerCase();
  return /\.(mp4|webm|ogg|mov|m4v)$/i.test(cleanUrl);
};

interface ProjectClientProps {
  initialCategory?: string;
}

const CATEGORY_TABS = [
  { name: "ALL", slug: "", label: "ALL", href: "/projects" },
  { name: "PEB BUILDING", slug: "peb-building", label: "PEB BUILDING", href: "/projects/peb-building/" },
  { name: "INDUSTRIAL SHED", slug: "industrial-shed", label: "INDUSTRIAL SHED", href: "/projects/industrial-shed/" },
  { name: "WAREHOUSE", slug: "warehouse", label: "WAREHOUSE", href: "/projects/warehouse/" },
  { name: "Turnkey EPC", slug: "turnkey-epc", label: "Turnkey EPC", href: "/projects/turnkey-epc/" },
];

const ProjectClient: React.FC<ProjectClientProps> = ({ initialCategory = "ALL" }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { projects, loading } = useAppSelector((state) => state.projects);
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    // Handle backward compatibility for legacy ?category= query param
    const category = searchParams.get("category");
    if (category) {
      const matched = CATEGORY_TABS.find(
        (c) =>
          c.name.toLowerCase().replace(/[^a-z0-9]/g, "") ===
          category.toLowerCase().replace(/[^a-z0-9]/g, ""),
      );
      if (matched && matched.slug) {
        router.replace(matched.href);
      } else if (matched) {
        setActiveCategory(matched.name);
      }
    }
  }, [searchParams, router]);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const normalizeCategory = (cat: string) => {
    return cat ? cat.toLowerCase().replace(/[^a-z0-9]/g, "") : "";
  };

  const filteredProjects =
    activeCategory === "ALL"
      ? projects
      : projects.filter(
          (project) =>
            normalizeCategory(project.category) ===
            normalizeCategory(activeCategory),
        );

  return (
    <>
      <ImageBanner
        backgroundImage="/Projects/banner.png"
        breadcrumbText="OUR PORTFOLIO"
        children={
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
            <span className="text-(--text-white)">
              {activeCategory === "ALL" ? "Featured " : `${activeCategory} `}
            </span>
            <br />
            <span className="text-(--text-brand)">Projects</span>
          </h1>
        }
        description=""
      />

      {/* Category Filter */}
      <div className="relative z-9 w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-14 py-8 border-b">
        <div className="flex flex-wrap justify-start items-center gap-3 md:gap-4 lg:gap-5 w-full">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.name;
            return (
              <Link
                key={tab.name}
                href={tab.href}
                scroll={false}
                className="shrink-0 w-fit cursor-pointer"
                onClick={() => setActiveCategory(tab.name)}
              >
                <div
                  className={`inline-block whitespace-nowrap transition-all duration-300 py-2 px-6 md:px-7 rounded uppercase tracking-wide shadow-sm text-sm md:text-base font-bold font-opensans ${
                    isActive
                      ? "bg-(--primary-background) text-(--text-white)"
                      : "bg-[#F4F4F4] text-(--text-secondary) hover:bg-(--primary-background) hover:text-(--text-white)"
                  }`}
                >
                  {tab.label}
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-14 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {loading ? (
            // Skeleton Loader
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-96 bg-gray-200 rounded-3xl animate-pulse"
              ></div>
            ))
          ) : filteredProjects.length > 0 ? (
            filteredProjects.map((project) => {
              const slug = getProjectSlug(project);
              return (
                <Link
                  key={project._id}
                  href={`/projects/${slug}`}
                  className="group relative bg-(--primary-foreground) rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.14)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  {/* Image Container */}
                  <div className="relative h-64 md:h-72 w-full overflow-hidden bg-gray-100">
                    <div className="absolute inset-0 z-0" />
                    {isVideoUrl(project.projectImages[0]) ? (
                      <video
                        src={getImages(project.projectImages[0])}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                    ) : (
                      <img
                        src={getImages(project.projectImages[0])}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                    )}
                    
                    {/* Tag */}
                    <span className="absolute top-6 left-6 bg-white/90 group-hover:bg-(--primary-background) group-hover:text-white duration-300 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-gray-800 rounded-full uppercase tracking-wider z-10 shadow-sm">
                      {project.category}
                    </span>

                    {/* Hover Overlay & Button */}
                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span
                        style={{
                          background:
                            "linear-gradient(89.51deg, #BA2028 -1.91%, rgba(186, 32, 40, 0.9) 99.13%)",
                        }}
                        className="text-white px-7 py-3 rounded-xl text-sm font-bold font-play uppercase tracking-wider transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-lg flex items-center gap-2"
                      >
                        <span>View Project</span>
                        <HiArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 bg-(--primary-foreground) relative z-10 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold font-play text-(--primary-background) mb-2 line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="text-gray-500 font-medium font-opensans text-sm md:text-base flex items-center gap-1.5">
                        <HiOutlineLocationMarker className="w-4 h-4 text-(--text-brand)" />
                        <span>{project.location || "Gujarat"}</span>
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold font-play text-(--text-brand)">
                      <span>Read Case Study</span>
                      <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center py-20 text-center">
              <h3 className="text-2xl font-bold text-gray-400">
                No Projects Found
              </h3>
              <p className="text-gray-500 mt-2">
                We couldn't find any projects in this category.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProjectClient;
