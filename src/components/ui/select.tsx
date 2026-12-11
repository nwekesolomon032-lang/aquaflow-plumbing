import * as React from 'react';
import {ChevronDown} from 'lucide-react';
import {cn} from '@/src/lib/utils';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({className, children, ...props}, ref) => {
    return (
      <div className="relative w-full">
        <select
          ref={ref}
          className={cn(
            'flex h-11 w-full appearance-none rounded-md border border-slate-300 bg-white pl-3.5 pr-10 py-2 text-sm text-[#0B1F3A] transition-colors duration-150 focus-visible:outline-none focus-visible:border-[#0369A1] focus-visible:ring-2 focus-visible:ring-[#0369A1]/15 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-600',
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
          aria-hidden="true"
        />
      </div>
    );
  }
);
Select.displayName = 'Select';
