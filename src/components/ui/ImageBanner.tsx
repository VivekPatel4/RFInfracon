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
  height = "100vh",
  breadcrumbText,
  children,
  description,
  gradient = "linear-gradient(265.4deg, rgba(0, 0, 0, 0) 16.04%, rgba(0, 0, 0, 0.76) 107.31%)",
}) => {
  return (
    <section
      className="w-full max-h-[750px] bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div
        className="absolute inset-0 "
        style={{ background: gradient }}
      />
      <div
        className="relative w-full pt-48 py-16"
        style={{ height }}
      >
        <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-0">
          <div className="flex flex-col gap-4 lg:gap-6">
            {/* Breadcrumb */}
            {breadcrumbText && (
              <div className="flex items-baseline gap-1">
                <div className="hidden sm:block w-20 sm:w-24 md:w-40 h-px bg-(--primary-background) border border-(--text-brand)" />
                <h2 className="text-sm sm:text-base md:text-lg font-bold leading-relaxed text-(--text-brand) -ml-0.5">
                  {breadcrumbText}
                </h2>
              </div>
            )}

            {/* Content */}
            <div className="ml-0 sm:ml-24 md:ml-40">
              <div>
                {children}
              </div>

              {description && (
                <p className="text-sm sm:text-base md:text-lg text-justify font-opensans leading-relaxed text-(--bg-quaternary) w-full md:max-w-[50%]">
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
