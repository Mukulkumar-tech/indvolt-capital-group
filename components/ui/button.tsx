"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-semibold tracking-[0.02em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-navy text-white shadow-luxury hover:-translate-y-0.5 hover:bg-navy-950",
        gold: "gold-gradient text-navy shadow-gold hover:-translate-y-0.5",
        outline: "border border-white/30 bg-white/10 text-white backdrop-blur-xl hover:border-gold/70 hover:bg-white/16",
        ghost: "text-navy hover:bg-navy/5",
        white: "bg-white text-navy shadow-luxury hover:-translate-y-0.5"
      },
      size: {
        default: "h-12 px-6",
        sm: "h-10 px-4 text-xs",
        lg: "h-14 px-7 text-base",
        icon: "size-11"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, onPointerDown, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    function handlePointerDown(event: React.PointerEvent<HTMLElement>) {
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "pointer-events-none absolute size-10 rounded-full bg-white/45";
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      ripple.style.animation = "ripple 650ms ease-out forwards";
      target.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 680);
      (onPointerDown as React.PointerEventHandler<HTMLElement> | undefined)?.(event);
    }

    if (asChild) {
      return (
        <Comp
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          onPointerDown={handlePointerDown}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        onPointerDown={handlePointerDown}
        {...props}
      >
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        <span className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 group-hover:translate-y-0" />
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
