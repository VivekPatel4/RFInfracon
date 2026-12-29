'use client';
import { cva, type VariantProps } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';
import { ButtonHTMLAttributes, ReactNode, CSSProperties } from 'react';

const buttonClasses = cva(
  'inline-flex items-center cursor-pointer justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary: 'w-full !py-3 !text-base bg-[var(--button-bg-primary)] text-(--text-white) !font-bold rounded-lg uppercase hover:opacity-90 transition-all border-none',
        secondary: 'bg-button-bg-secondary text-button-text-primary hover:bg-secondary-light focus:ring-secondary-background',
        outline: 'border-2 border-button-border text-button-text-secondary bg-transparent hover:bg-gray-50 focus:ring-primary-background',
        ghost: 'text-button-text-secondary bg-transparent hover:bg-gray-100 focus:ring-primary-background',
      },
      size: {
        small: 'text-xs px-3 py-1.5',
        medium: 'text-xs px-4 py-2',
        large: 'text-lg px-6 py-3',
      },
    },
    defaultVariants: {
      variant: 'outline',
      size: 'medium',
    },
  }
)

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonClasses> {
  // Required parameters with defaults
  text?: string;
  text_font_size?: string;
  text_font_family?: string;
  text_font_weight?: string;
  text_line_height?: string;
  text_text_align?: string;
  text_color?: string;
  border_border?: string;
  border_border_radius?: string;

  // Optional parameters
  fill_background_color?: string;
  layout_width?: string;
  padding?: string;
  margin?: string;
  position?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;

  // Standard React props
  children?: ReactNode;
}

const Button = ({
  text = "Read More",
  text_font_size = "text-xs",
  text_font_family = "Play",
  text_font_weight = "font-normal",
  text_line_height = "leading-tight",
  text_text_align = "left",
  text_color,
  border_border = "1px solid #000000",
  border_border_radius,
  fill_background_color,
  layout_width,
  padding,
  margin,
  position,
  startIcon,
  endIcon,
  variant,
  size,
  disabled = false,
  className,
  children,
  onClick,
  type = 'button',
  ...props
}: ButtonProps) => {
  // Safe validation for optional parameters
  const hasValidBackgroundColor = fill_background_color && typeof fill_background_color === 'string' && fill_background_color.trim() !== ''
  const hasValidWidth = layout_width && typeof layout_width === 'string' && layout_width.trim() !== ''
  const hasValidPadding = padding && typeof padding === 'string' && padding.trim() !== ''
  const hasValidMargin = margin && typeof margin === 'string' && margin.trim() !== ''
  const hasValidPosition = position && typeof position === 'string' && position.trim() !== ''

  const optionalClasses = [
    hasValidBackgroundColor ? `bg-[${fill_background_color}]` : '',
    hasValidWidth ? `w-[${layout_width}]` : '',
    hasValidPadding ? `p-[${padding}]` : '',
    hasValidMargin ? `m-[${margin}]` : '',
    hasValidPosition ? position : '',
  ].filter(Boolean).join(' ')

  // Build custom styles for non-Tailwind properties
  const customStyles: CSSProperties = {
    ...(text_font_family && !text_font_family.startsWith('font-') && { fontFamily: text_font_family }),
    ...(text_text_align && text_text_align !== 'left' && { textAlign: text_text_align as CSSProperties['textAlign'] }),
    ...(border_border && { border: border_border }),
  }

  // Build Tailwind classes for styling
  const styleClasses = [
    text_font_size,
    text_font_family.startsWith('font-') ? text_font_family : '',
    text_font_weight,
    text_line_height,
    text_color,
    border_border_radius,
    // Only apply border if not using variant system
    !variant ? 'border border-button-border' : '',
  ].filter(Boolean).join(' ')

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      event.preventDefault()
      return
    }

    if (typeof onClick === 'function') {
      onClick(event)
    }
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      style={customStyles}
      className={twMerge(
        buttonClasses({ variant, size }),
        styleClasses,
        optionalClasses,
        className
      )}
      aria-disabled={disabled}
      {...props}
    >
      {startIcon && <span className="mr-1 inline-flex">{startIcon}</span>}
      {children || text}
      {endIcon && <span className="ml-1 inline-flex">{endIcon}</span>}
    </button>
  )
}

export default Button