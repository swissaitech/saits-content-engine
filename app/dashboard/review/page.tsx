import { Check } from "lucide-react";
import { Card } from "../components/Card";
import { Button } from "../components/Button";

const filters = [
  { label: "Alle", count: 0, active: true },
  { label: "Ausstehend", count: 0, active: false },
  { label: "Freigegeben", count: 0, active: false },
  { label: "Abgelehnt", count: 0, active: false },
];

export default function ReviewPage() {
  return (
    <div>
      <div className="mb-[var(--space-6)]">
        <span
          className="text-[var(--fs-label)] uppercase tracking-[var(--track-label)] text-[var(--ink-faint)] inline-flex items-center gap-[var(--space-2)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span className="w-[6px] h-[6px] rounded-full bg-[var(--rust)]" />
          FREIGABE
        </span>
        <h1
          className="text-[var(--fs-display)] font-bold tracking-[var(--track-tight)] text-[var(--ink)] mt-[6px] leading-[1.05]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Freigabe-Warteschlange
        </h1>
        <p className="text-[var(--fs-body)] text-[var(--ink-mid)] mt-[var(--space-2)]">
          Generierte Inhalte prüfen und freigeben oder ablehnen.
        </p>
      </div>

      <Card padding="sm">
        <div className="flex items-center justify-between p-[var(--space-4)] border-b border-[var(--border-soft)]">
          <div className="flex gap-[var(--space-2)]">
            {filters.map((f) => (
              <button
                key={f.label}
                className={`px-[var(--space-4)] py-[var(--space-2)] text-[var(--fs-sm)] font-medium rounded-[var(--radius-sm)] border-0 cursor-pointer transition-colors duration-100 ${
                  f.active
                    ? "bg-[var(--hover)] text-[var(--ink)]"
                    : "bg-transparent text-[var(--ink-soft)] hover:bg-[var(--hover)]"
                }`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {f.label}{" "}
                <span
                  className="text-[var(--fs-label)] text-[var(--ink-faint)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  ({f.count})
                </span>
              </button>
            ))}
          </div>
          <Button variant="primary">Sammel-Freigabe</Button>
        </div>

        <div className="p-[var(--space-8)] text-center">
          <div className="w-[64px] h-[64px] mx-auto mb-[var(--space-4)] rounded-full bg-[var(--surface-low)] flex items-center justify-center">
            <Check className="w-[32px] h-[32px] text-[var(--ink-ghost)]" strokeWidth={1.2} />
          </div>
          <h3
            className="text-[var(--fs-h3)] font-medium text-[var(--ink)] mb-[var(--space-2)]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Keine Inhalte zur Prüfung
          </h3>
          <p className="text-[var(--fs-sm)] text-[var(--ink-faint)] max-w-[380px] mx-auto">
            Inhalte erscheinen hier, sobald sie generiert wurden. Erstelle neue Inhalte oder warte auf die geplante Generierung.
          </p>
        </div>
      </Card>
    </div>
  );
}
