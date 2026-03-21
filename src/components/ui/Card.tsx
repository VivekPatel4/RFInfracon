"use client";

import Link from "next/link";
import React, { ReactNode } from "react";

interface CardProps {
  title: string;
  description: string;
  items?: string[];
  icon?: ReactNode;
  linkHref?: string;
  linkText?: string;
}

const Card = ({
  title,
  description,
  items = [],
  icon,
  linkHref = "#",
  linkText = "Learn More",
}: CardProps) => {
  return (
    <div className="bg-(--primary-foreground) rounded-[20px] p-6 shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow">
      {icon && (
        <div className="w-14 h-14 bg-(--bg-brand-soft) border border-(--bg-brand-alt) rounded-2xl flex items-center justify-center mb-6 shrink-0 shadow-sm">
          {icon}
        </div>
      )}

      {/* Title */}
      <h3 className="text-2xl font-bold mb-4 text-(--text-secondary)">
        {title}
      </h3>

      {/* Description */}
      <p className="text-(--text-secondary) font-opensans mb-6 leading-relaxed lg:text-lg opacity-80">
        {description}
      </p>

      {/* List */}
      {items.length > 0 && (
        <ul className="space-y-2 mb-4 text-sm text-(--text-secondary) grow">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="w-1 h-1 rounded-full bg-(--bg-brand-alt) mt-2 shrink-0" />
              <span className="font-opensans text-sm md:text-base opacity-90">
                {item}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Card;
