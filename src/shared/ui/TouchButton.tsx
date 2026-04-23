import type { ButtonHTMLAttributes, ReactNode } from "react";

type TouchButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function TouchButton({ children, variant = "primary", ...buttonProps }: TouchButtonProps) {
  return (
    <button className={`touch-button touch-button--${variant}`} type="button" {...buttonProps}>
      {children}
    </button>
  );
}
