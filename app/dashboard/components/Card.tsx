interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg";
}

const paddingMap = {
  sm: "p-[var(--space-4)]",
  md: "p-[22px]",
  lg: "p-[var(--space-6)]",
};

export function Card({ children, className = "", padding = "md" }: CardProps) {
  return (
    <div
      className={`bg-[var(--surface)] border border-[var(--border-soft)] rounded-[var(--radius)] ${paddingMap[padding]} ${className}`}
    >
      {children}
    </div>
  );
}
