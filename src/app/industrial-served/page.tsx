import React from 'react';
import IndustrialServedHeroSection from '@/components/industrial-served/IndustrialServedHeroSection';
import IndustriesGridSection from '@/components/industrial-served/IndustriesGridSection';
import Achievements from '@/components/UI/Achievements';

export default function IndustrialServedPage() {
    const achievementStats = [
        { value: 8, label: 'Industries Served' },
        { value: 35, label: 'Projects Delivered' },
        { value: 85, label: 'Client Satisfaction' }
    ];

    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            {/* Hero Section */}
            <IndustrialServedHeroSection />

            {/* Industries Grid Section */}
            <IndustriesGridSection />

            {/* Achievements Section */}
            <Achievements
                stats={achievementStats}
            />
        </main>
    );
}
