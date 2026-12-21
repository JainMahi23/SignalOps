import { forwardRef, type TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ hasError = false, className = '', rows = 3, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        aria-invalid={hasError || undefined}
        className={`w-full rounded-md bg-[#0B101B] px-3.5 py-2.5 text-sm text-[#E6ECF5] placeholder:text-[#4F607A] border transition-colors duration-150 resize-y min-h-[82px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 disabled:opacity-60 disabled:cursor-not-allowed ${
          hasError
            ? 'border-[#DC2626]/70 focus-visible:border-[#EF4444] focus-visible:ring-[#DC2626]/25'
            : 'border-[#1E293B] hover:border-[#2E3F58] focus-visible:border-[#3B82F6] focus-visible:ring-[#3B82F6]/25'
        } ${className}`}
        {...props}
      />
    );
  }
);

Textarea.displayName = 'Textarea';
