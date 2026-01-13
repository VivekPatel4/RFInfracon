import React from 'react';
import ImageBanner from '@/components/UI/ImageBanner';

const IndustrialServedHeroSection: React.FC = () => {
    return (
        <ImageBanner
            backgroundImage="/industrial-served/hero-bg.jpg"
            height="38rem"
            breadcrumbText="INDUSTRIAL SERVED"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium."
            gradient="linear-gradient(267.31deg, rgba(0, 0, 0, 0) -6.47%, #000000 93.35%)"
        >
            <span className="text-[var(--text-brand)]">PEB </span>Solutions
        </ImageBanner>
    );
};

export default IndustrialServedHeroSection;
