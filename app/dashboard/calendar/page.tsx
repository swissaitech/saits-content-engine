import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "../components/Card";

const weekdays = ["MO", "DI", "MI", "DO", "FR", "SA", "SO"];

export default function CalendarPage() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = firstDay === 0 ? 6 : firstDay - 1;

  const monthNames = [
    "Januar", "Februar", "März", "April", "Mai", "Juni",
    "Juli", "August", "September", "Oktober", "November", "Dezember",
  ];

  return (
    <div>
      <div className="mb-[var(--space-6)]">
        <span
          className="text-[var(--fs-label)] uppercase tracking-[var(--track-label)] text-[var(--ink-faint)] inline-flex items-center gap-[var(--space-2)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span className="w-[6px] h-[6px] rounded-full bg-[var(--rust)]" />
          KALENDER
        </span>
        <h1
          className="text-[var(--fs-display)] font-bold tracking-[var(--track-tight)] text-[var(--ink)] mt-[6px] leading-[1.05]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Content-Kalender
        </h1>
        <p className="text-[var(--fs-body)] text-[var(--ink-mid)] mt-[var(--space-2)]">
          Geplante und veröffentlichte Inhalte im Überblick.
        </p>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-[var(--space-5)]">
          <button className="p-[var(--space-2)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] bg-transparent border-0 cursor-pointer text-[var(--ink)] transition-colors duration-100">
            <ChevronLeft className="w-[20px] h-[20px]" />
          </button>
          <h2
            className="text-[var(--fs-h3)] font-semibold text-[var(--ink)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {monthNames[month]} {year}
          </h2>
          <button className="p-[var(--space-2)] hover:bg-[var(--hover)] rounded-[var(--radius-sm)] bg-transparent border-0 cursor-pointer text-[var(--ink)] transition-colors duration-100">
            <ChevronRight className="w-[20px] h-[20px]" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-[2px]">
          {weekdays.map((day) => (
            <div
              key={day}
              className="text-center py-[var(--space-2)] text-[var(--fs-label)] uppercase tracking-[var(--track-label)] text-[var(--ink-faint)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {day}
            </div>
          ))}

          {Array.from({ length: offset }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const isToday =
              day === today.getDate() &&
              month === today.getMonth() &&
              year === today.getFullYear();

            return (
              <div
                key={day}
                className={`aspect-square p-[var(--space-2)] rounded-[var(--radius-sm)] cursor-pointer transition-colors duration-100 hover:bg-[var(--hover)] ${
                  isToday
                    ? "bg-[var(--rust-tint)] border border-[var(--rust)]"
                    : "border border-[var(--border-soft)]"
                }`}
              >
                <div
                  className={`text-[var(--fs-sm)] font-medium ${
                    isToday ? "text-[var(--rust)]" : "text-[var(--ink)]"
                  }`}
                  style={
                    isToday
                      ? { fontFamily: "var(--font-mono)" }
                      : undefined
                  }
                >
                  {day}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
