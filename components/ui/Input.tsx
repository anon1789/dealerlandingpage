import React from 'react';
import { cn } from '../../utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className, ...props }) => {
  return (
    <div className="group relative w-full space-y-1">
      <input
        className={cn(
          "peer w-full border-b border-white/30 bg-transparent px-0 py-3 pt-6 text-xl font-light text-white outline-none transition-all placeholder:text-transparent focus:border-white focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-red-500",
          className
        )}
        placeholder={label}
        {...props}
      />
      <label
        className={cn(
          "pointer-events-none absolute left-0 top-1.5 text-xs font-medium uppercase tracking-widest text-white/40 transition-all",
          "peer-placeholder-shown:top-4 peer-placeholder-shown:text-lg peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-white/40",
          "peer-focus:top-1.5 peer-focus:text-xs peer-focus:tracking-widest peer-focus:text-white"
        )}
      >
        {label}
      </label>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    options: { value: string; label: string }[];
    error?: string;
}

export const Select: React.FC<SelectProps> = ({ label, options, error, className, ...props }) => {
    return (
        <div className="group relative w-full space-y-1">
            <select
                 className={cn(
                    "peer w-full appearance-none border-b border-white/30 bg-transparent px-0 py-3 pt-6 text-xl font-light text-white outline-none transition-all focus:border-white focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50",
                    error && "border-red-500",
                    className
                  )}
                {...props}
            >
                <option value="" disabled hidden></option>
                {options.map(opt => (
                    <option key={opt.value} value={opt.value} className="bg-black text-white">
                        {opt.label}
                    </option>
                ))}
            </select>
             <label
                className={cn(
                  "pointer-events-none absolute left-0 top-1.5 text-xs font-medium uppercase tracking-widest text-white/40 transition-all",
                  props.value === "" ? "top-4 text-lg tracking-normal" : "top-1.5 text-xs tracking-widest text-white",
                  "peer-focus:top-1.5 peer-focus:text-xs peer-focus:tracking-widest peer-focus:text-white"
                )}
            >
                {label}
            </label>
            <div className="pointer-events-none absolute right-0 top-5 text-white">
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
            {error && <span className="text-xs text-red-500">{error}</span>}
        </div>
    )
}