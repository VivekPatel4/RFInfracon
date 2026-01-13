'use client';
import { cva, type VariantProps } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';
import { HTMLAttributes, ReactNode } from 'react';

const badgeClasses = cva(
    'inline-flex items-center justify-center font-sans font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
    {
        variants: {
            variant: {
                neutral: 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--bg-quaternary)]',
                primary: 'bg-[var(--primary-background)] text-[var(--primary-foreground)] hover:bg-[var(--primary-dark)]',
                outline: 'border border-[var(--border-primary)] text-[var(--text-secondary)] bg-transparent hover:bg-gray-50',
                brand: 'bg-[var(--primary-background)] text-[var(--text-white)]',
                success: 'bg-green-100 text-green-800',
                warning: 'bg-yellow-100 text-yellow-800',
                error: 'bg-red-100 text-red-800',
            },
            size: {
                small: 'text-[10px] px-2 py-0.5',
                medium: 'text-sm px-4 py-1.5',
                large: 'text-base px-5 py-2',
            },
            shape: {
                rounded: 'rounded-md',
                pill: 'rounded-full',
            }
        },
        defaultVariants: {
            variant: 'neutral',
            size: 'medium',
            shape: 'pill',
        },
    }
)

export interface BadgeProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeClasses> {
    text?: string;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
}

const Badge = ({
    className,
    variant,
    size,
    shape,
    text,
    children,
    startIcon,
    endIcon,
    ...props
}: BadgeProps) => {
    return (
        <div className={twMerge(badgeClasses({ variant, size, shape }), className)} {...props}>
            {startIcon && <span className="mr-1.5 inline-flex">{startIcon}</span>}
            {children || text}
            {endIcon && <span className="ml-1.5 inline-flex">{endIcon}</span>}
        </div>
    );
};

export default Badge;
