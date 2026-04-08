'use client';

import type { InputHTMLAttributes } from 'react';

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function TextInput({ label, className = '', id, ...props }: TextInputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs text-champagne/70 tracking-wide uppercase font-body"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`
          bg-obsidian border border-midnight rounded-[12px]
          px-4 py-2.5 text-sm text-silver-mist
          placeholder:text-champagne/50
          focus:border-aurora focus:shadow-[0_0_12px_rgba(125,211,192,0.15)]
          focus:outline-none
          transition-all duration-150
          ${className}
        `}
        {...props}
      />
    </div>
  );
}
