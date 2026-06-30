import { cn } from "@/lib/utils";
import { InputHTMLAttributes } from "react";

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label: string;
};

export function Checkbox({ label, className, id, ...props }: CheckboxProps) {
  const checkboxId =
    id ?? label.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

  return (
    <label
      htmlFor={checkboxId}
      className={cn(
        "flex cursor-pointer items-center gap-3 text-sm text-secondary",
        props.disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <input
        id={checkboxId}
        type="checkbox"
        className="size-4 rounded border-secondary/20 text-primary focus:ring-primary/30"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}
