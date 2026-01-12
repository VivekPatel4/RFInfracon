'use client';
import { cva, type VariantProps } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';
import { HTMLAttributes } from 'react';

const paginationClasses = cva(
  'flex items-center justify-center space-x-1 md:space-x-2',
  {
    variants: {
      size: {
        small: 'text-xs',
        medium: 'text-sm',
        large: 'text-base',
      },
    },
    defaultVariants: {
      size: 'medium',
    },
  }
)

const paginationItemClasses = cva(
  'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        default: 'text-text-secondary hover:text-[var(--primary-background)] hover:bg-gray-50',
        active: 'bg-[var(--primary-background)] text-[var(--primary-foreground)] font-bold',
        disabled: 'text-text-muted cursor-not-allowed',
      },
      size: {
        small: 'w-8 h-8 text-xs',
        medium: 'w-10 h-10 text-sm',
        large: 'w-12 h-12 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'medium',
    },
  }
)

interface PaginationProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof paginationClasses> {
  // Optional parameters
  layout_width?: string;
  position?: string;

  // Pagination specific props
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  showPrevNext?: boolean;
  showFirstLast?: boolean;
  maxVisiblePages?: number;
}

const Pagination = ({
  // Optional parameters (no defaults)
  layout_width,
  position,

  // Pagination props with defaults
  currentPage = 1,
  totalPages = 5,
  onPageChange,
  showPrevNext = true,
  showFirstLast = false,
  maxVisiblePages = 5,

  // Standard React props
  size,
  className,
  ...props
}: PaginationProps) => {
  // Safe validation for optional parameters
  const hasValidWidth = layout_width && typeof layout_width === 'string' && layout_width.trim() !== ''
  const hasValidPosition = position && typeof position === 'string' && position.trim() !== ''

  const optionalClasses = [
    hasValidWidth ? `w-[${layout_width}]` : '',
    hasValidPosition ? position : '',
  ].filter(Boolean).join(' ')

  // Calculate visible page numbers
  const getVisiblePages = () => {
    const pages: (number | string)[] = []
    const half = Math.floor(maxVisiblePages / 2)

    let start = Math.max(1, currentPage - half)
    let end = Math.min(totalPages, start + maxVisiblePages - 1)

    // Adjust start if we're near the end
    if (end - start < maxVisiblePages - 1) {
      start = Math.max(1, end - maxVisiblePages + 1)
    }

    // Add first page and ellipsis if needed
    if (start > 1) {
      if (showFirstLast) pages.push(1)
      if (start > 2) pages.push('...')
    }

    // Add visible page numbers
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }

    // Add ellipsis and last page if needed
    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('...')
      if (showFirstLast) pages.push(totalPages)
    }

    return pages
  }

  const handlePageClick = (page: number | string) => {
    if (typeof page === 'number' && page !== currentPage && onPageChange) {
      onPageChange(page)
    }
  }

  const handlePrevClick = () => {
    if (currentPage > 1 && onPageChange) {
      onPageChange(currentPage - 1)
    }
  }

  const handleNextClick = () => {
    if (currentPage < totalPages && onPageChange) {
      onPageChange(currentPage + 1)
    }
  }

  const visiblePages = getVisiblePages()

  return (
    <div
      className={twMerge(
        paginationClasses({ size }),
        optionalClasses,
        className
      )}
      role="navigation"
      aria-label="Pagination"
      {...props}
    >
      {/* Previous Button */}
      {showPrevNext && (
        <button
          onClick={handlePrevClick}
          disabled={currentPage === 1}
          className={twMerge(
            paginationItemClasses({
              variant: currentPage === 1 ? 'disabled' : 'default',
              size,
            }),
            'rounded-sm border border-button-border'
          )}
          aria-label="Previous page"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      )}

      {/* Page Numbers */}
      {visiblePages.map((page, index) => (
        <button
          key={index}
          onClick={() => handlePageClick(page)}
          disabled={page === '...'}
          className={twMerge(
            paginationItemClasses({
              variant:
                page === currentPage
                  ? 'active'
                  : page === '...' ? 'disabled' : 'default',
              size,
            }),
            'rounded-sm border border-button-border',
            page === currentPage && 'border-[var(--primary-background)]'
          )}
          aria-label={
            page === '...' ? 'More pages'
              : `Go to page ${page}`
          }
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      {/* Next Button */}
      {showPrevNext && (
        <button
          onClick={handleNextClick}
          disabled={currentPage === totalPages}
          className={twMerge(
            paginationItemClasses({
              variant: currentPage === totalPages ? 'disabled' : 'default',
              size,
            }),
            'rounded-sm border border-button-border'
          )}
          aria-label="Next page"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      )}
    </div>
  )
}

export default Pagination