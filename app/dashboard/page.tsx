import { FileText, Video, ImageIcon, TrendingUp } from "lucide-react";
import { MetricCard } from "./components/MetricCard";
import { Card } from "./components/Card";

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-[var(--space-6)]">
        <span
          className="text-[var(--fs-label)] uppercase tracking-[var(--track-label)] text-[var(--ink-faint)] inline-flex items-center gap-[var(--space-2)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span className="w-[6px] h-[6px] rounded-full bg-[var(--rust)]" />
          DASHBOARD
        </span>
        <h1
          className="text-[var(--fs-display)] font-bold tracking-[var(--track-tight)] text-[var(--ink)] mt-[6px] leading-[1.05]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Übersicht
        </h1>
        <p className="text-[var(--fs-body)] text-[var(--ink-mid)] mt-[var(--space-2)]">
          Content-Performance und Pipeline-Status auf einen Blick.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--space-4)] mb-[var(--space-6)]">
        <MetricCard
          label="INHALTE"
          value="0"
          icon={<FileText className="w-full h-full" strokeWidth={1.6} />}
          sub="+0 diese Woche"
        />
        <MetricCard
          label="VIDEOS"
          value="0"
          icon={<Video className="w-full h-full" strokeWidth={1.6} />}
          sub="0 ausstehend"
        />
        <MetricCard
          label="BILDER"
          value="0"
          icon={<ImageIcon className="w-full h-full" strokeWidth={1.6} />}
          sub="0 freigegeben"
        />
        <MetricCard
          label="TRENDS"
          value="0"
          icon={<TrendingUp className="w-full h-full" strokeWidth={1.6} />}
          sub="Aktive Themen"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--space-4)]">
        <Card>
          <h2
            className="text-[var(--fs-h3)] font-semibold text-[var(--ink)] mb-[var(--space-4)]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Schnellaktionen
          </h2>
          <div className="flex flex-col gap-[var(--space-3)]">
            <button className="w-full text-left px-[var(--space-4)] py-[var(--space-3)] rounded-[var(--radius-sm)] border border-[var(--border-soft)] hover:bg-[var(--hover)] transition-colors duration-100 bg-transparent cursor-pointer">
              <div className="font-medium text-[var(--ink)] text-[var(--fs-body)]">
                Neuen Inhalt erstellen
              </div>
              <div className="text-[var(--fs-sm)] text-[var(--ink-faint)] mt-[2px]">
                Content aus Trends oder Themen generieren
              </div>
            </button>
            <button className="w-full text-left px-[var(--space-4)] py-[var(--space-3)] rounded-[var(--radius-sm)] border border-[var(--border-soft)] hover:bg-[var(--hover)] transition-colors duration-100 bg-transparent cursor-pointer">
              <div className="font-medium text-[var(--ink)] text-[var(--fs-body)]">
                Stil-DNA hinzufügen
              </div>
              <div className="text-[var(--fs-sm)] text-[var(--ink-faint)] mt-[2px]">
                Video- oder Post-URL analysieren
              </div>
            </button>
            <button className="w-full text-left px-[var(--space-4)] py-[var(--space-3)] rounded-[var(--radius-sm)] border border-[var(--border-soft)] hover:bg-[var(--hover)] transition-colors duration-100 bg-transparent cursor-pointer">
              <div className="font-medium text-[var(--ink)] text-[var(--fs-body)]">
                Freigabe-Warteschlange
              </div>
              <div className="text-[var(--fs-sm)] text-[var(--ink-faint)] mt-[2px]">
                0 Einträge zur Prüfung
              </div>
            </button>
          </div>
        </Card>

        <Card>
          <h2
            className="text-[var(--fs-h3)] font-semibold text-[var(--ink)] mb-[var(--space-4)]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Letzte Aktivität
          </h2>
          <div className="text-center py-[var(--space-8)]">
            <FileText className="w-[48px] h-[48px] mx-auto mb-[var(--space-3)] text-[var(--ink-ghost)]" strokeWidth={1.2} />
            <p className="text-[var(--fs-sm)] text-[var(--ink-faint)]">
              Keine recente Aktivität
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
