"use client";

import { type ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  icon?: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}

const variantClasses = {
  primary:
    "bg-[var(--ink)] text-[var(--app-bg)] border-transparent hover:bg-[var(--rust)]",
  secondary:
    "bg-transparent text-[var(--ink)] border-[var(--border)] hover:bg-[var(--hover)]",
  ghost:
    "bg-transparent text-[var(--ink-mid)] border-transparent hover:text-[var(--ink)]",
};

const sizeClasses = {
  sm: "h-[32px] px-[var(--space-3)] text-[12px]",
  md: "h-[38px] px-[var(--space-4)] text-[13px]",
};

export function Button({
  children,
  variant = "secondary",
  size = "md",
  icon,
  onClick,
  className = "",
  disabled = false,
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-[var(--space-2)] rounded-[var(--radius-sm)] font-semibold border cursor-pointer transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      style={{ fontFamily: "var(--font-body)" }}
    >
      {icon && <span className="w-[14px] h-[14px] flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
