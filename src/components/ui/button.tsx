import * as React from 'react';
import {cn} from '@/src/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'aqua';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({className, variant = 'primary', size = 'md', type = 'button', ...props}, ref) => {
    const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
      primary:
        'bg-[#0B1F3A] text-white hover:bg-[#132D52] active:bg-[#071426] border border-transparent',
      aqua: 'bg-[#0369A1] text-white hover:bg-[#0284C7] active:bg-[#075985] border border-transparent',
      secondary:
        'bg-[#EFEFE9] text-[#0B1F3A] hover:bg-[#E2E2DB] border border-transparent',
      outline:
        'bg-white text-[#0B1F3A] border border-slate-300 hover:bg-[#F7F7F5] hover:border-slate-400',
      ghost: 'bg-transparent text-[#0B1F3A] hover:bg-[#F7F7F5] border border-transparent',
    };

    const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
      sm: 'h-10 px-4 py-2 text-sm',
      md: 'h-11 px-5 py-2.5 text-sm',
      lg: 'h-12 px-6 py-3 text-base',
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
