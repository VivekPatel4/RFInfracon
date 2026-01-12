"use client";
import React from 'react';

type RatingBarProps = {
    rating: number;
    fill_background_color?: string;
    layout_width?: string;
    className?: string;
    maxRating?: number;
};

const RatingBar: React.FC<RatingBarProps> = ({
    rating,
    fill_background_color = "bg-gray-200",
    layout_width, // Not strictly used with flex, but can be
    className = "",
    maxRating = 5
}) => {
    return (
        <div className={`flex gap-1 ${className}`} style={{ width: layout_width }}>
            {[...Array(maxRating)].map((_, index) => (
                <svg
                    key={index}
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={index < rating ? "#BA2028" : "#A0A0A0"}
                    stroke={index < rating ? "#BA2028" : "#A0A0A0"}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-[20px] h-[20px]"
                >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
            ))}
        </div>
    );
};

export default RatingBar;
