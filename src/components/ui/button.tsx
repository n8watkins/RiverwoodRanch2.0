import * as React from "react";
import { clsx } from "clsx";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    return (
      <button
        className={clsx(
          "inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed",
          {
            "bg-[var(--ranch-green-500)] text-white hover:bg-[var(--ranch-green-600)] focus:ring-[var(--ranch-green-400)] hover:transform hover:-translate-y-0.5 hover:shadow-md active:transform active:translate-y-0 active:shadow-sm": variant === "primary",
            "bg-[var(--ranch-gold-500)] text-[var(--ranch-cream-900)] hover:bg-[var(--ranch-gold-600)] focus:ring-[var(--ranch-gold-400)] hover:transform hover:-translate-y-0.5 hover:shadow-md active:transform active:translate-y-0 active:shadow-sm": variant === "secondary",
            "border-2 border-[var(--ranch-green-500)] bg-transparent text-[var(--ranch-green-500)] hover:bg-[var(--ranch-green-500)] hover:text-white focus:ring-[var(--ranch-green-400)] hover:transform hover:-translate-y-0.5 hover:shadow-md active:transform active:translate-y-0 active:shadow-sm": variant === "outline",
            "text-[var(--ranch-green-700)] hover:bg-[var(--ranch-green-100)] focus:ring-[var(--ranch-green-400)]": variant === "ghost",
            "h-10 px-4 py-2 text-sm rounded-lg": size === "default",
            "h-8 px-3 py-1 text-xs rounded-md": size === "sm",
            "h-12 px-6 py-3 text-base rounded-xl": size === "lg",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };