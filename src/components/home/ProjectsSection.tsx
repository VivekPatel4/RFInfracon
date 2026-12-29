"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import {
  IoIosArrowBack,
  IoIosArrowForward,
  IoMdArrowForward,
} from "react-icons/io";
import Button from "@/components/ui/Button";
import Badge from "../ui/Badge";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchHomeProjects } from "@/store/Slice/projectSlice";
import { getImages } from "@/utils/utils";
import { getProjectSlug } from "@/utils/projectUtils";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ProjectsSection() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { homeProjects } = useAppSelector((state) => state.projects);
  const [currentSlide, setCurrentSlide] = useState<number>(2);

  useEffect(() => {
    dispatch(fetchHomeProjects());
  }, [dispatch]);

  useEffect(() => {
    if (homeProjects.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % homeProjects.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [homeProjects.length]);

  const handlePrevious = (): void => {
    setCurrentSlide(
      (prev) => (prev - 1 + homeProjects.length) % homeProjects.length,
    );
  };

  const handleNext = (): void => {
    setCurrentSlide((prev) => (prev + 1) % homeProjects.length);
  };

  const handleViewAllProjects = (): void => {
    router.push("/projects");
  };

  return (
    <section
      className="w-full bg-cover bg-center bg-no-repeat bg-[#F5F5F5] relative overflow-hidden"
      style={{
        backgroundImage: "url('/home/Featured-Projects-bg.png')",
      }}
    >
      <div className="container mx-auto px-4 md:px-10 py-16 lg:py-20 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 lg:space-y-4">
          <Badge text="Projects" />

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-play leading-tight wrap-anywhere">
            <span className="text-(--text-secondary)">
              Featured Industrial{" "}
            </span>
            <span className="text-(--primary-background) ">Projects</span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-(--text-secondary) font-opensans  max-w-4xl mx-auto">
            We have delivered factory sheds, warehouses, cold storage
            facilities, and PEB structures designed to meet operational, safety,
            and scalability requirements across diverse industries.
          </p>
        </div>

        {/* Projects Carousel */}
        <div className="relative mb-6 lg:mb-8">
          <div className="relative h-[270px] sm:h-[330px] md:h-[380px] lg:h-[410px] w-full perspective-1000 flex items-center justify-center">
            {homeProjects.map((project, index) => {
              const len = homeProjects.length;
              let offset = (index - currentSlide + len) % len;
              if (offset > len / 2) offset -= len;

              // Determine styles based on offset
              let zIndexClass = "z-0";
              let sizeClasses = "w-28 h-28 lg:w-48 lg:h-48"; // Default fallback
              let grayscale = "grayscale";
              let positionClasses = "left-1/2 top-1/2";
              let opacityClass = "opacity-100";
              let transformScale = "scale-75";
              let cursorClass = "cursor-pointer"; // Enable clicking

              if (offset === 0) {
                // Center
                zIndexClass = "z-50";
                grayscale = "grayscale-0";
                sizeClasses = "w-64 h-64 sm:w-76 sm:h-76 md:w-88 md:h-88 lg:w-[380px] lg:h-[380px]";
                positionClasses = "left-1/2 top-1/2";
                transformScale = "scale-100";
                cursorClass = "cursor-default";
              } else if (Math.abs(offset) === 1) {
                // Immediate Neighbors (straight horizontal single line)
                zIndexClass = "z-40";
                sizeClasses = "w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64";
                transformScale = "scale-90";
                positionClasses =
                  offset === 1
                    ? "left-[calc(50%+28%)] lg:left-[calc(50%+26%)] top-1/2"
                    : "left-[calc(50%-28%)] lg:left-[calc(50%-26%)] top-1/2";
              } else if (Math.abs(offset) === 2) {
                // Outer Neighbors (straight horizontal single line)
                zIndexClass = "z-30";
                sizeClasses = "w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-52 lg:h-52";
                transformScale = "scale-75";
                opacityClass = "opacity-0 md:opacity-70 lg:opacity-100";
                positionClasses =
                  offset === 2
                    ? "left-[calc(50%+46%)] lg:left-[calc(50%+43%)] top-1/2"
                    : "left-[calc(50%-46%)] lg:left-[calc(50%-43%)] top-1/2";
              } else {
                opacityClass = "opacity-0 pointer-events-none";
                positionClasses = "left-1/2 top-1/2";
                transformScale = "scale-50";
                cursorClass = "";
              }

              const isCenter = offset === 0;

              return (
                <div
                  key={project._id}
                  onClick={() => setCurrentSlide(index)}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-in-out ${sizeClasses} ${zIndexClass} ${positionClasses} ${opacityClass} ${cursorClass} ${transformScale} ${isCenter ? "group [perspective:1000px]" : ""}`}
                >
                  <div
                    className={`relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] ${isCenter ? "lg:group-hover:[transform:rotateY(180deg)]" : ""}`}
                  >
                    {/* Front Face */}
                    <div
                      className={`absolute inset-0 w-full h-full [backface-visibility:hidden] bg-gray-200 overflow-hidden border-[0.5px] border-(--border-primary) shadow-[0px_0px_4.8px_1px_#9D9D9D] rounded-full ${grayscale}`}
                    >
                      <Image
                        src={getImages(project.projectImages[0])}
                        alt={project.title}
                        fill
                        unoptimized
                        className="object-cover"
                      />

                      {/* Overlay for Center Slide */}
                      {isCenter && (
                        <div className="absolute inset-0 bg-black/20 flex flex-col justify-end items-center pb-12 lg:pb-16 px-6 sm:px-10 lg:px-12 text-center animate-fadeIn">
                          {project.title && (
                            <h3 className="text-(--text-white) font-play font-bold text-lg lg:text-2xl mb-1 drop-shadow-md whitespace-normal wrap-break-word max-w-[85%] mx-auto">
                              {project.title}
                            </h3>
                          )}
                          {project.location && (
                            <p className="text-white/90 font-play text-sm lg:text-base drop-shadow-md whitespace-normal wrap-break-word max-w-[80%] mx-auto">
                              {project.location}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Back Face */}
                    <div
                      className={`absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-white overflow-hidden border-[0.5px] border-(--border-primary) shadow-[0px_0px_4.8px_1px_#9D9D9D] rounded-full flex flex-col items-center justify-center p-6 sm:p-8 lg:p-10 text-center`}
                    >
                      <div className="flex flex-col items-center justify-center h-full w-full space-y-3 sm:space-y-4 px-2">
                        {project.features && project.features.length > 0 ? (
                          <div className="overflow-y-auto max-h-[60%] w-full no-scrollbar flex flex-col items-center">
                            <ul className="text-black/80 font-opensans text-[11px] sm:text-xs space-y-2 text-left bg-transparent w-full px-2 sm:px-4">
                              {project.features.map(
                                (feature: string, idx: number) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2"
                                  >
                                    <span className="shrink-0 mt-[0.35rem] w-1.5 h-1.5 rounded-full bg-(--primary-background)" />
                                    <span
                                      className="whitespace-normal wrap-break-word leading-snug"
                                      dangerouslySetInnerHTML={{
                                        __html: feature,
                                      }}
                                    />
                                  </li>
                                ),
                              )}
                            </ul>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center">
                            <h4 className="font-play font-bold text-gray-900 text-sm sm:text-base mb-1">
                              {project.title}
                            </h4>
                            <p className="text-xs text-gray-500 font-opensans">
                              {project.location || "Gujarat"}
                            </p>
                          </div>
                        )}

                        <Link
                          href={`/projects/${getProjectSlug(project)}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-(--primary-background) text-white text-xs font-bold font-play uppercase tracking-wider hover:bg-[#901f23] transition-all shadow-md hover:scale-105 active:scale-95 shrink-0"
                        >
                          <span>Explore Project</span>
                          <IoMdArrowForward size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-center gap-6 mb-8 lg:mb-10">
          <button
            onClick={handlePrevious}
            className="group cursor-pointer w-14 h-14 rounded-full bg-black shadow-xl flex items-center justify-center hover:bg-(--primary-background) transition-all duration-300 active:scale-90"
            aria-label="Previous project"
          >
            <IoIosArrowBack
              color="white"
              size={24}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </button>
          <button
            onClick={handleNext}
            className="group cursor-pointer w-14 h-14 rounded-full bg-black shadow-xl flex items-center justify-center hover:bg-(--primary-background) transition-all duration-300 active:scale-90"
            aria-label="Next project"
          >
            <IoIosArrowForward
              color="white"
              size={24}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>

        <div className="text-center animate-fadeInUp duration-300">
          {/* <Link suppressHydrationWarning href="/projects"> */}
          <Button
            text_font_size="text-base lg:text-lg"
            text_color="text-white"
            fill_background_color="bg-black"
            border_border_radius="rounded-lg"
            className="group w-full max-w-[90vw] sm:w-auto h-auto min-h-12 py-3 px-8 bg-black border border-(--border-primary) hover:bg-(--primary-background) hover:scale-105 whitespace-normal"
            onClick={handleViewAllProjects}
            endIcon={
              <IoMdArrowForward
                color="white"
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            }
          >
            View All Projects
          </Button>
          {/* </Link> */}
        </div>
      </div>
    </section>
  );
}
