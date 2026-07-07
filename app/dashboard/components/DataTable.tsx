import { type ReactNode } from "react";

interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  mono?: boolean;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  emptyMessage?: string;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  rows,
  emptyMessage = "Keine Einträge vorhanden",
}: DataTableProps<T>) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-[var(--border)]">
            {columns.map((col) => (
              <th
                key={col.key}
                className="text-left py-[var(--space-3)] px-[var(--space-3)] text-[var(--fs-label)] uppercase tracking-[var(--track-label)] text-[var(--ink-faint)] font-medium"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="py-[var(--space-8)] text-center text-[var(--fs-sm)] text-[var(--ink-faint)]"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr
                key={i}
                className="border-b border-[var(--border-soft)] hover:bg-[var(--hover)] transition-colors duration-100"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`py-[var(--space-3)] px-[var(--space-3)] text-[var(--fs-body)] text-[var(--ink)] ${col.mono ? "" : ""}`}
                    style={
                      col.mono
                        ? {
                            fontFamily: "var(--font-mono)",
                            fontSize: "var(--fs-sm)",
                            letterSpacing: "0.02em",
                          }
                        : undefined
                    }
                  >
                    {col.render
                      ? col.render(row)
                      : (row[col.key] as ReactNode) ?? "—"}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
