import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fox-amber focus-visible:ring-offset-2 focus-visible:ring-offset-fox-bg-primary disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-fox-amber text-fox-bg-primary hover:bg-fox-amber/90 shadow-fox-glow",
        secondary:
          "bg-fox-bg-card text-fox-text-primary border border-fox-border hover:bg-fox-border/50 hover:border-fox-text-muted",
        outline:
          "border border-fox-border bg-transparent text-fox-text-primary hover:bg-fox-bg-card hover:border-fox-amber-muted",
        ghost:
          "text-fox-text-secondary hover:text-fox-text-primary hover:bg-fox-bg-card",
        destructive:
          "bg-fox-red/20 text-fox-red border border-fox-red/30 hover:bg-fox-red/30",
        link: "text-fox-amber underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-12 rounded-lg px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
