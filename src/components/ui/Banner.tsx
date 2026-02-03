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

            <div className="relative h-92 w-full py-16">
                <div className="w-full max-w-screen-2xl mx-auto">
                    <div className="flex flex-col gap-4 lg:gap-2">
                        {/* Breadcrumb */}
                        <div className="flex items-center gap-1">
                            <div className="w-20 sm:w-24 md:w-40 h-px bg-(--primary-background) border border-(--text-brand)"></div>
                            <h2 className="text-sm sm:text-base md:text-lg font-bold leading-relaxed text-(--text-brand) -ml-0.5">
                                {breadcrumb}
                            </h2>
                        </div>

                        {/* Main Title */}
                        <div className="ml-20 sm:ml-24 md:ml-40">
                            <h1 className="text-2xl md:text-4xl lg:text-5xl max-w-[90%] md:max-w-[70%] font-bold leading-tight text-(--text-white) mb-4 md:mb-5">
                                <span className="text-(--text-white) ">{children}</span>
                            </h1>
                            {description && (
                                <div className="flex items-center gap-1 text-(--text-white) max-w-[90%]">
                                    {startIcon && <span>{startIcon}</span>}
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