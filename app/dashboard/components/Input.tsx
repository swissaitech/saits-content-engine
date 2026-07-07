"use client";

interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  type?: "text" | "url" | "email" | "password";
  className?: string;
  mono?: boolean;
}

export function Input({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  className = "",
  mono = false,
}: InputProps) {
  return (
    <div className={`flex flex-col gap-[var(--space-1)] ${className}`}>
      {label && (
        <label
          className="text-[var(--fs-label)] uppercase tracking-[var(--track-label)] text-[var(--ink-faint)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={`h-[38px] px-[var(--space-3)] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-low)] text-[var(--ink)] text-[13px] outline-none transition-colors duration-150 placeholder:text-[var(--ink-faint)] focus:border-[var(--rust)] ${mono ? "" : ""}`}
        style={{
          fontFamily: mono ? "var(--font-mono)" : "var(--font-body)",
          letterSpacing: mono ? "0.02em" : undefined,
        }}
      />
    </div>
  );
}
