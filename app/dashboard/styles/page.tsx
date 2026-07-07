import { Link as LinkIcon, Plus } from "lucide-react";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { Input } from "../components/Input";

export default function StylesPage() {
  return (
    <div>
      <div className="mb-[var(--space-6)] flex items-start justify-between">
        <div>
          <span
            className="text-[var(--fs-label)] uppercase tracking-[var(--track-label)] text-[var(--ink-faint)] inline-flex items-center gap-[var(--space-2)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <span className="w-[6px] h-[6px] rounded-full bg-[var(--rust)]" />
            STIL-DNA
          </span>
          <h1
            className="text-[var(--fs-display)] font-bold tracking-[var(--track-tight)] text-[var(--ink)] mt-[6px] leading-[1.05]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Stil-DNA
          </h1>
          <p className="text-[var(--fs-body)] text-[var(--ink-mid)] mt-[var(--space-2)]">
            Design-Kits aus Inspirationsquellen extrahieren und verwalten.
          </p>
        </div>
        <Button variant="primary" icon={<Plus className="w-full h-full" strokeWidth={1.8} />}>
          Neue Quelle
        </Button>
      </div>

      <Card className="mb-[var(--space-4)]">
        <h2
          className="text-[var(--fs-h3)] font-semibold text-[var(--ink)] mb-[var(--space-4)]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          URL analysieren
        </h2>
        <div className="flex gap-[var(--space-3)] items-end">
          <Input
            label="QUELLE"
            placeholder="https://instagram.com/p/... oder Video-URL"
            className="flex-1"
            mono
          />
          <Button variant="primary">Extrahieren</Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--space-4)]">
        <div className="bg-[var(--surface)] border-2 border-dashed border-[var(--border)] rounded-[var(--radius)] p-[22px] flex flex-col items-center justify-center text-center min-h-[280px]">
          <div className="w-[64px] h-[64px] rounded-full bg-[var(--surface-low)] flex items-center justify-center mb-[var(--space-4)]">
            <LinkIcon className="w-[32px] h-[32px] text-[var(--ink-ghost)]" strokeWidth={1.2} />
          </div>
          <h3
            className="text-[var(--fs-h3)] font-medium text-[var(--ink)] mb-[var(--space-2)]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Inspiration hinzufügen
          </h3>
          <p className="text-[var(--fs-sm)] text-[var(--ink-faint)] mb-[var(--space-4)] max-w-[260px]">
            Video- oder Post-URL einfügen, um die Stil-DNA zu analysieren und zu extrahieren.
          </p>
          <Button variant="secondary">Jetzt starten</Button>
        </div>
      </div>
    </div>
  );
}
