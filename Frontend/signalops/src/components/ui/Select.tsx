import { forwardRef, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ hasError = false, className = '', children, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <select
          ref={ref}
          aria-invalid={hasError || undefined}
          className={`w-full h-10 appearance-none rounded-md bg-[#0B101B] pl-3.5 pr-9 text-sm text-[#E6ECF5] border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${
            hasError
              ? 'border-[#DC2626]/70 focus-visible:border-[#EF4444] focus-visible:ring-[#DC2626]/25'
              : 'border-[#1E293B] hover:border-[#2E3F58] focus-visible:border-[#3B82F6] focus-visible:ring-[#3B82F6]/25'
          } ${className}`}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
          aria-hidden="true"
        />
      </div>
    );
  }
);

Select.displayName = 'Select';
