import * as React from 'react';
import {cn} from '@/src/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({className, ...props}, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'flex min-h-[120px] w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 transition-colors duration-150 focus-visible:outline-none focus-visible:border-[#0369A1] focus-visible:ring-2 focus-visible:ring-[#0369A1]/15 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus-visible:ring-red-600/15',
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';
