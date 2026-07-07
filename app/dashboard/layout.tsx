import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[var(--app-bg)]">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <TopBar />
        <main className="flex-1 overflow-auto py-[28px] px-[36px]">
          {children}
        </main>
        <footer className="h-[var(--bottombar-h)] flex items-center px-[28px] border-t border-[var(--border-soft)] gap-[18px]"
          style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.02em", color: "var(--ink-faint)" }}
        >
          <span className="flex items-center gap-[var(--space-2)]">
            <span className="w-[6px] h-[6px] rounded-full bg-[var(--green)] animate-pulse" />
            SYSTEM AKTIV
          </span>
          <span className="flex-1" />
          <span>v0.1.0</span>
        </footer>
      </div>
    </div>
  );
}
