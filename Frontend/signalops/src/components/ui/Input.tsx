import { forwardRef, type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  monospace?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ hasError = false, monospace = false, className = '', ...props }, ref) => {
    return (
      <input
        ref={ref}
        aria-invalid={hasError || undefined}
        className={`w-full h-10 rounded-md bg-[#0B101B] px-3.5 text-sm text-[#E6ECF5] placeholder:text-[#4F607A] border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 disabled:opacity-60 disabled:cursor-not-allowed ${
          hasError
            ? 'border-[#DC2626]/70 focus-visible:border-[#EF4444] focus-visible:ring-[#DC2626]/25'
            : 'border-[#1E293B] hover:border-[#2E3F58] focus-visible:border-[#3B82F6] focus-visible:ring-[#3B82F6]/25'
        } ${monospace ? 'font-mono text-[13px]' : ''} ${className}`}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';
