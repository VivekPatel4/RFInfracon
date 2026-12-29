"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchProjects } from "@/store/Slice/projectSlice";
import { getImages } from "@/utils/utils";
import Button from "@/components/ui/Button";

const ProjectsSection: React.FC = () => {
  const dispatch = useAppDispatch();
  const { projects, loading } = useAppSelector((state) => state.projects);
  const [mounted, setMounted] = React.useState(false);

  useEffect(() => {
    setMounted(true);
    dispatch(fetchProjects());
  }, [dispatch]);

  const displayProjects = projects ? projects.slice(0, 6) : [];

  if (!mounted) {
    return null;
  }

  if (!loading && displayProjects.length === 0) {
    return null;
  }

  return (
    <section className="w-full py-16 px-4 md:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-play text-(--text-secondary) tracking-tight mb-3">
            Real PEB Projects Executed Across Gujarat
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-opensans max-w-2xl mx-auto">
            Industrial clients don't trust renders; they trust execution.
          </p>
        </div>

        {/* 6 Projects Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 mb-10">
          {loading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="flex flex-col items-center animate-pulse">
                  <div className="w-full aspect-[4/3] rounded-2xl bg-gray-200 mb-3" />
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-1" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              ))
            : displayProjects.map((project) => {
                const rawImage =
                  project.projectImages && project.projectImages.length > 0
                    ? project.projectImages[0]
                    : "";
                const imageUrl = getImages(rawImage);

                return (
                  <div
                    key={project._id}
                    className="group flex flex-col items-center text-center transition-all duration-300"
                  >
                    {/* Project Image Card */}
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-gray-200 shadow-xs group-hover:shadow-lg transition-all duration-300 bg-gray-100 mb-3">
                      <Image
                        src={imageUrl}
                        alt={project.title || "PEB Project Execution"}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Project Title */}
                    <h3 className="font-play font-bold text-sm sm:text-base text-gray-900 leading-snug line-clamp-1">
                      {project.title}
                    </h3>

                    {/* Project Location */}
                    <p className="font-opensans text-xs text-gray-500 mt-1 line-clamp-1">
                      {project.location || (project as any).category || "Gujarat, India"}
                    </p>
                  </div>
                );
              })}
        </div>

        {/* View More Projects CTA Button */}
        <div className="flex justify-center">
          <Link href="/projects">
            <Button
              variant="primary"
              size="small"
              text="View More Projects"
              endIcon={<FiArrowRight size={18} />}
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
