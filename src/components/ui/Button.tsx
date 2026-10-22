import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-saffron-500 to-saffron-600 text-white shadow-warm hover:from-saffron-600 hover:to-saffron-700 hover:shadow-warm-lg active:scale-[0.98]",
        secondary:
          "bg-gradient-to-r from-golden-400 to-golden-500 text-golden-900 shadow-golden hover:from-golden-500 hover:to-golden-600 active:scale-[0.98]",
        outline:
          "border-2 border-saffron-300 bg-transparent text-saffron-700 hover:bg-saffron-50 hover:border-saffron-400 active:scale-[0.98]",
        ghost:
          "text-warm-700 hover:bg-saffron-50 hover:text-saffron-700",
        link: "text-saffron-600 underline-offset-4 hover:underline hover:text-saffron-700",
        destructive:
          "bg-red-500 text-white hover:bg-red-600 active:scale-[0.98]",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 text-base",
        xl: "h-14 px-10 text-lg",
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
        ref={ref as any}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
