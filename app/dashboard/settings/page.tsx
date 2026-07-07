import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { Pill } from "../components/Pill";

const brands = [
  { name: "SAITS.ai", desc: "B2B Enterprise AI", status: "Aktiv" as const },
  { name: "theairob", desc: "Personal AI Content", status: "Aktiv" as const },
];

const connections = [
  { name: "Telegram Bot", status: "Nicht verbunden", connected: false },
  { name: "Higgsfield MCP", status: "Nicht verbunden", connected: false },
  { name: "HeyGen API", status: "Nicht verbunden", connected: false },
];

export default function SettingsPage() {
  return (
    <div>
      <div className="mb-[var(--space-6)]">
        <span
          className="text-[var(--fs-label)] uppercase tracking-[var(--track-label)] text-[var(--ink-faint)] inline-flex items-center gap-[var(--space-2)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span className="w-[6px] h-[6px] rounded-full bg-[var(--rust)]" />
          EINSTELLUNGEN
        </span>
        <h1
          className="text-[var(--fs-display)] font-bold tracking-[var(--track-tight)] text-[var(--ink)] mt-[6px] leading-[1.05]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Einstellungen
        </h1>
        <p className="text-[var(--fs-body)] text-[var(--ink-mid)] mt-[var(--space-2)]">
          Content Engine konfigurieren — Marken, API-Verbindungen und Parameter.
        </p>
      </div>

      <div className="flex flex-col gap-[var(--space-4)]">
        <Card>
          <h2
            className="text-[var(--fs-h3)] font-semibold text-[var(--ink)] mb-[var(--space-4)]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Marken
          </h2>
          <div className="flex flex-col gap-[var(--space-3)]">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="flex items-center justify-between p-[var(--space-4)] border border-[var(--border-soft)] rounded-[var(--radius-sm)]"
              >
                <div>
                  <div className="font-medium text-[var(--ink)] text-[var(--fs-body)]">
                    {brand.name}
                  </div>
                  <div className="text-[var(--fs-sm)] text-[var(--ink-faint)] mt-[2px]">
                    {brand.desc}
                  </div>
                </div>
                <div className="flex items-center gap-[var(--space-3)]">
                  <Pill variant="approved">{brand.status}</Pill>
                  <Button variant="ghost" size="sm">
                    Konfigurieren
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2
            className="text-[var(--fs-h3)] font-semibold text-[var(--ink)] mb-[var(--space-4)]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            API-Verbindungen
          </h2>
          <div className="flex flex-col gap-[var(--space-3)]">
            {connections.map((conn) => (
              <div
                key={conn.name}
                className="flex items-center justify-between p-[var(--space-4)] border border-[var(--border-soft)] rounded-[var(--radius-sm)]"
              >
                <div className="font-medium text-[var(--ink)] text-[var(--fs-body)]">
                  {conn.name}
                </div>
                <div className="flex items-center gap-[var(--space-3)]">
                  <Pill variant={conn.connected ? "approved" : "draft"}>
                    {conn.status}
                  </Pill>
                  <Button variant="ghost" size="sm">
                    Verbinden
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2
            className="text-[var(--fs-h3)] font-semibold text-[var(--ink)] mb-[var(--space-4)]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Generierung
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-4)]">
            <Input label="ANTHROPIC API KEY" placeholder="sk-ant-..." type="password" mono />
            <Input label="OPENAI API KEY" placeholder="sk-..." type="password" mono />
            <Input label="TELEGRAM BOT TOKEN" placeholder="123456:ABC..." type="password" mono />
            <Input label="TELEGRAM CHAT ID" placeholder="-100..." mono />
          </div>
          <div className="mt-[var(--space-4)]">
            <Button variant="primary">Speichern</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
