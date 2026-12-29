import React from 'react'

interface BannerProps {
    backgroundImage?: string
    breadcrumb: string
    children: React.ReactNode
    description?: string
    startIcon?: React.ReactNode
}

const Banner = ({ backgroundImage, breadcrumb, children, description, startIcon }: BannerProps) => {
    return (
        <section
            className="relative w-full mt-24 sm:mt-36 bg-(--secondary-background) bg-cover bg-center bg-no-repeat z-40"
            style={backgroundImage ? { backgroundImage: `url('${backgroundImage}')` } : undefined}
        >
            {/* Overlay */}
            <div className="absolute inset-0" />

            <div className="relative min-h-92 h-auto w-full py-12 md:py-16 flex flex-col justify-center">
                <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-14">
                    <div className="flex flex-col gap-4 lg:gap-2">
                        {/* Breadcrumb */}
                        <div className="flex items-center gap-1">
                            <div className="w-20 sm:w-24 md:w-40 h-px bg-(--primary-background) border border-(--text-brand)"></div>
                            <h2 className="text-sm sm:text-base md:text-lg font-bold leading-relaxed text-(--text-brand) -ml-0.5">
                                {breadcrumb}
                            </h2>
                        </div>

                        {/* Main Title */}
                        <div className="ml-0 sm:ml-24 md:ml-40">
                            <div className="text-2xl md:text-4xl lg:text-5xl max-w-[95%] lg:max-w-[88%] font-bold leading-tight text-(--text-white) mb-4 md:mb-5 break-words">
                                {children}
                            </div>
                            {description && (
                                <div className="flex items-center gap-2 text-(--text-white) max-w-[95%]">
                                    {startIcon && <span className="shrink-0">{startIcon}</span>}
                                    <p className="text-sm sm:text-base md:text-lg font-opensans leading-relaxed">
                                        {description}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Banner