import React from 'react';
import ImageBanner from '@/components/ui/ImageBanner';

const IndustrialServedHeroSection: React.FC = () => {
    return (
        <ImageBanner
            backgroundImage="/industrial-served/hero-bg.jpg"
            breadcrumbText="INDUSTRIAL SERVED"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium."
            children={<h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight text-(--text-white) mb-4 md:mb-6">
                <span className="text-(--text-brand)">PEB <span className="text-(--text-white)">Solutions</span></span>
            </h1>}
        >
        </ImageBanner>
    );
};

export default IndustrialServedHeroSection;
