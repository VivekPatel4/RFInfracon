import React from "react";

interface ImageBannerProps {
  backgroundImage: string;
  height?: string;
  breadcrumbText?: string;
  children?: React.ReactNode;
  description?: string;
  gradient?: string;
}

const ImageBanner: React.FC<ImageBannerProps> = ({
  backgroundImage,
  height = "38rem",
  breadcrumbText,
  children,
  description,
  gradient = "linear-gradient(266.21deg, rgba(0, 0, 0, 0) 1.21%, rgba(0, 0, 0, 0.76) 97.59%)",
}) => {
  return (
    <section
      className="w-full bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 "
        style={{ background: gradient }}
      />

      <div
        className="relative w-full py-16"
        style={{ height }}
      >
        <div className="w-full max-w-screen-2xl mx-auto">
          <div className="flex flex-col gap-4 lg:gap-6">

            {/* Breadcrumb */}
            {breadcrumbText && (
              <div className="flex items-baseline gap-1">
                <div className="w-20 sm:w-24 md:w-40 h-px bg-[var(--primary-background)] border border-[var(--text-brand)]" />
                <h2 className="text-sm sm:text-base md:text-lg font-bold leading-relaxed text-[var(--text-brand)] -ml-0.5">
                  {breadcrumbText}
                </h2>
              </div>
            )}

            {/* Content */}
            <div className="ml-20 sm:ml-24 md:ml-40">
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight text-[var(--text-white)] mb-4 md:mb-6">
                {children}
              </h1>

              {description && (
                <p className="text-sm sm:text-base md:text-lg font-normal leading-relaxed text-[var(--bg-quaternary)] max-w-[90%] md:max-w-[50%]">
                  {description}
                </p>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageBanner;
