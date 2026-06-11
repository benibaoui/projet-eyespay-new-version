import { InputHTMLAttributes, ReactNode, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: ReactNode;
  endAdornment?: ReactNode;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, icon, endAdornment, error, className = '', ...rest }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-1.5 block text-xs font-light text-slate-500">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            className={`input-base ${icon ? 'pl-11' : ''} ${endAdornment ? 'pr-12' : ''} ${
              error ? 'border-red-500/40 focus:border-red-500/60' : ''
            } ${className}`}
            {...rest}
          />
          {endAdornment && (
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
              {endAdornment}
            </span>
          )}
        </div>
        {error && (
          <p className="mt-1.5 text-[11px] font-light text-red-400">{error}</p>
        )}
      </div>
    );
  },
);
Input.displayName = 'Input';
export default Input;
