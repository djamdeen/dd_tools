import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle2, Info, type LucideIcon } from "lucide-react";
import { HTMLAttributes } from "react";

type AlertVariant = "success" | "error" | "warning" | "info";

export type AlertProps = HTMLAttributes<HTMLDivElement> & {
  variant?: AlertVariant;
  title?: string;
};

const variantConfig: Record<
  AlertVariant,
  { icon: LucideIcon; classes: string }
> = {
  success: {
    icon: CheckCircle2,
    classes: "border-success/20 bg-success/5 text-success",
  },
  error: {
    icon: AlertCircle,
    classes: "border-error/20 bg-error/5 text-error",
  },
  warning: {
    icon: AlertCircle,
    classes: "border-warning/20 bg-warning/5 text-warning",
  },
  info: {
    icon: Info,
    classes: "border-secondary/10 bg-secondary/5 text-secondary",
  },
};

export function Alert({
  className,
  variant = "info",
  title,
  children,
  ...props
}: AlertProps) {
  const { icon: Icon, classes } = variantConfig[variant];

  return (
    <div
      role="alert"
      className={cn(
        "flex gap-3 rounded-lg border px-4 py-3 text-sm",
        classes,
        className,
      )}
      {...props}
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div className="flex flex-col gap-1">
        {title ? <p className="font-medium">{title}</p> : null}
        {children ? <div className="text-secondary/80">{children}</div> : null}
      </div>
    </div>
  );
}
