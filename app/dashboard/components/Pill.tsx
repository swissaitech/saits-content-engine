type PillVariant = "draft" | "pending" | "approved" | "rejected" | "posted" | "default";

interface PillProps {
  children: React.ReactNode;
  variant?: PillVariant;
}

const variantClasses: Record<PillVariant, string> = {
  draft: "bg-[var(--hover)] text-[var(--ink-mid)]",
  pending: "bg-[var(--amber-tint)] text-[var(--amber)]",
  approved: "bg-[var(--green-tint)] text-[var(--green)]",
  rejected: "bg-[var(--error-tint)] text-[var(--error)]",
  posted: "bg-[var(--rust-tint)] text-[var(--rust)]",
  default: "bg-[var(--hover)] text-[var(--ink-mid)]",
};

const dotClasses: Record<PillVariant, string> = {
  draft: "bg-[var(--ink-soft)]",
  pending: "bg-[var(--amber)]",
  approved: "bg-[var(--green)]",
  rejected: "bg-[var(--error)]",
  posted: "bg-[var(--rust)]",
  default: "bg-[var(--ink-soft)]",
};

export function Pill({ children, variant = "default" }: PillProps) {
  return (
    <span
      className={`inline-flex items-center gap-[6px] h-[22px] px-[9px] rounded-full text-[11.5px] font-medium ${variantClasses[variant]}`}
      style={{ fontFamily: "var(--font-body)" }}
    >
      <span className={`w-[6px] h-[6px] rounded-full ${dotClasses[variant]}`} />
      {children}
    </span>
  );
}
