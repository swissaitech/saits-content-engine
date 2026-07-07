import { type ReactNode } from "react";

interface MetricCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  sub?: string;
}

export function MetricCard({ label, value, icon, sub }: MetricCardProps) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border-soft)] rounded-[var(--radius)] p-[22px]">
      <div className="flex items-center justify-between mb-[var(--space-3)]">
        <span
          className="text-[var(--fs-label)] uppercase tracking-[var(--track-label)] text-[var(--ink-faint)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {label}
        </span>
        {icon && (
          <span className="text-[var(--ink-soft)] w-[18px] h-[18px]">
            {icon}
          </span>
        )}
      </div>
      <div
        className="text-[var(--fs-h2)] font-bold tracking-[var(--track-tight)] text-[var(--ink)]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {value}
      </div>
      {sub && (
        <div
          className="text-[var(--fs-sm)] text-[var(--ink-faint)] mt-[var(--space-1)]"
          style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.02em" }}
        >
          {sub}
        </div>
      )}
    </div>
  );
}
