import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

export type FileInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label?: string;
  hint?: string;
  error?: string;
};

export const FileInput = forwardRef<HTMLInputElement, FileInputProps>(
  function FileInput({ className, label, hint, error, id, ...props }, ref) {
    const inputId =
      id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="flex w-full flex-col gap-2">
        {label ? (
          <label htmlFor={inputId} className="text-sm font-medium text-secondary">
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          type="file"
          className={cn(
            "block w-full rounded-lg border border-secondary/10 bg-white px-4 py-2.5 text-sm text-secondary",
            "file:mr-4 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5",
            "file:text-sm file:font-medium file:text-primary",
            "transition-colors duration-150",
            "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-error focus:border-error focus:ring-error/20",
            className,
          )}
          {...props}
        />
        {error ? (
          <p className="text-sm text-error" role="alert">
            {error}
          </p>
        ) : hint ? (
          <p className="text-sm text-secondary/60">{hint}</p>
        ) : null}
      </div>
    );
  },
);
