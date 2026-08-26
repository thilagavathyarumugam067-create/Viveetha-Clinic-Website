import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap rounded-full font-semibold text-[0.82rem] transition-all duration-200 ease-out disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--primary))]",
  {
    variants: {
      variant: {
        primary:
          "bg-[hsl(var(--primary))] text-white hover:bg-[hsl(var(--primary))]/90",
        secondary:
          "bg-[hsl(var(--surface-dark))] text-white hover:bg-[hsl(var(--surface-dark))]/85",
        ghost:
          "border border-white/35 text-white bg-transparent hover:bg-white/10",
        light:
          "bg-white text-[hsl(var(--primary))] hover:bg-white/90",
        outline:
          "border border-[hsl(var(--border))] text-[hsl(var(--surface-dark))] bg-transparent hover:bg-[hsl(var(--surface-light))]",
        tag:
          "bg-white/8 border border-white/15 text-white/65 font-medium cursor-default hover:bg-white/8",
      },
      size: {
        default: "h-11 px-7",
        sm: "h-9 px-5",
        lg: "h-12 px-9",
        pill: "h-auto px-4 py-2",
      },
    },
    defaultVariants: {
      variant: "primary",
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
