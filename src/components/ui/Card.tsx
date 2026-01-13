'use client';

import Link from 'next/link';
import React, { ReactNode } from 'react';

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
  linkHref = '#',
  linkText = 'Learn More'
}: CardProps) => {
  return (
    <div className="bg-white rounded-[20px] p-6 shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow">
      {icon && (
        <div className="w-14 h-14 bg-(--primary-background) rounded-2xl flex items-center justify-center mb-6 shrink-0">
          {icon}
        </div>
      )}

      {/* Title */}
      <h3 className="text-2xl font-bold text-gray-900 mb-4">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 mb-6 leading-relaxed">
        {description}
      </p>

      {/* List */}
      {items.length > 0 && (
        <ul className="space-y-2 mb-4 text-sm text-gray-600 grow">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Link */}
      <Link href={linkHref} className="inline-flex items-center gap-2 font-bold text-gray-900 hover:text-(--text-brand) transition-colors mt-auto group">
        {linkText}
        <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </div>
  );
};

export default Card;