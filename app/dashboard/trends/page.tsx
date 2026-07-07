import { RefreshCw } from "lucide-react";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { DataTable } from "../components/DataTable";
import { Pill } from "../components/Pill";

interface TrendRow {
  id: string;
  thema: string;
  quelle: string;
  status: string;
  datum: string;
  [key: string]: unknown;
}

const columns = [
  { key: "id", header: "ID", mono: true },
  { key: "thema", header: "THEMA" },
  { key: "quelle", header: "QUELLE", mono: true },
  {
    key: "status",
    header: "STATUS",
    render: (row: TrendRow) => {
      const variant =
        row.status === "Aktiv"
          ? "approved"
          : row.status === "Neu"
            ? "pending"
            : "draft";
      return <Pill variant={variant}>{row.status}</Pill>;
    },
  },
  { key: "datum", header: "DATUM", mono: true },
];

const emptyRows: TrendRow[] = [];

export default function TrendsPage() {
  return (
    <div>
      <div className="mb-[var(--space-6)] flex items-start justify-between">
        <div>
          <span
            className="text-[var(--fs-label)] uppercase tracking-[var(--track-label)] text-[var(--ink-faint)] inline-flex items-center gap-[var(--space-2)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <span className="w-[6px] h-[6px] rounded-full bg-[var(--rust)]" />
            TRENDS
          </span>
          <h1
            className="text-[var(--fs-display)] font-bold tracking-[var(--track-tight)] text-[var(--ink)] mt-[6px] leading-[1.05]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Trend-Radar
          </h1>
          <p className="text-[var(--fs-body)] text-[var(--ink-mid)] mt-[var(--space-2)]">
            Trendthemen aus KI-Nachrichtenquellen und sozialen Plattformen.
          </p>
        </div>
        <Button
          variant="secondary"
          icon={<RefreshCw className="w-full h-full" strokeWidth={1.8} />}
        >
          Aktualisieren
        </Button>
      </div>

      <Card padding="sm">
        <DataTable
          columns={columns}
          rows={emptyRows}
          emptyMessage="Keine Trends vorhanden. Konfiguriere Quellen, um Trends zu erfassen."
        />
      </Card>
    </div>
  );
}
