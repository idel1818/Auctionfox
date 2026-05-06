import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-fox-amber/20 text-fox-amber border border-fox-amber/30",
        secondary:
          "bg-fox-bg-card text-fox-text-secondary border border-fox-border",
        success: "bg-fox-green/20 text-fox-green border border-fox-green/30",
        danger: "bg-fox-red/20 text-fox-red border border-fox-red/30",
        warning:
          "bg-fox-amber/20 text-fox-amber border border-fox-amber-muted/30",
        info: "bg-fox-blue/20 text-fox-blue border border-fox-blue/30",
        outline: "border border-fox-border text-fox-text-secondary",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
