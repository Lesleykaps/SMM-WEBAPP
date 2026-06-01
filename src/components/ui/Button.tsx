import { type ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  pill?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary font-bold hover:scale-105 transition-transform",
  secondary:
    "bg-transparent border border-outline-variant text-primary font-bold hover:bg-surface-container transition-colors",
  ghost:
    "bg-transparent text-primary font-bold hover:opacity-80 transition-opacity",
};

export function Button({
  variant = "primary",
  pill = true,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`px-stack-lg py-stack-md text-body-md ${pill ? "rounded-full" : "rounded-lg"} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
