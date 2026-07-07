"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  Palette,
  TrendingUp,
  Settings,
  Plus,
} from "lucide-react";

const navigation = [
  { name: "Übersicht", href: "/dashboard", icon: LayoutDashboard },
  { name: "Freigabe", href: "/dashboard/review", icon: CheckSquare },
  { name: "Kalender", href: "/dashboard/calendar", icon: Calendar },
  { name: "Stil-DNA", href: "/dashboard/styles", icon: Palette },
  { name: "Trends", href: "/dashboard/trends", icon: TrendingUp },
  { name: "Einstellungen", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="w-[var(--sidebar-w)] bg-[var(--sidebar-bg)] border-r border-[var(--border)] flex flex-col py-[26px] px-[18px] h-screen sticky top-0"
    >
      <div className="flex flex-col items-start gap-[9px] px-[4px] mb-[26px]">
        <span
          className="text-[20px] font-bold tracking-[var(--track-tight)] text-[var(--ink)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          SAITS
        </span>
        <span
          className="text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-soft)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Content Engine
        </span>
      </div>

      <button
        className="w-full bg-transparent text-[var(--ink)] border-[1.5px] border-[var(--rust)] rounded-[var(--radius-sm)] h-[40px] flex items-center justify-center gap-[var(--space-2)] cursor-pointer transition-colors duration-150 hover:bg-[var(--rust)] hover:text-[var(--app-bg)] text-[13px] font-semibold"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <Plus className="w-[13px] h-[13px]" strokeWidth={2} />
        Neuer Inhalt
      </button>

      <nav className="flex flex-col gap-[2px] mt-[18px]">
        {navigation.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-[11px] w-full py-[9px] px-[10px] border-0 rounded-[6px] text-[13.5px] font-medium text-left cursor-pointer relative transition-colors duration-100 no-underline ${
                isActive
                  ? "text-[var(--ink)] bg-[rgba(var(--ink-rgb),0.07)]"
                  : "text-[var(--ink-mid)] bg-transparent hover:bg-[rgba(var(--ink-rgb),0.05)]"
              }`}
              style={{ fontFamily: "var(--font-body)" }}
            >
              {isActive && (
                <span className="absolute left-[-18px] top-[8px] bottom-[8px] w-[2px] bg-[var(--rust)] rounded-r-[2px]" />
              )}
              <item.icon className="w-[16px] h-[16px]" strokeWidth={1.6} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-[10px] py-[12px] px-[8px] border-t border-[var(--border)]">
        <div className="w-[30px] h-[30px] rounded-full bg-[var(--ink)] text-[var(--app-bg)] flex items-center justify-center text-[11px] font-semibold flex-shrink-0">
          RS
        </div>
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-[12.5px] font-semibold text-[var(--ink)] leading-tight">
            Robert S.
          </span>
          <span
            className="text-[11px] text-[var(--ink-faint)] leading-tight mt-[2px]"
            style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.02em" }}
          >
            ADMIN
          </span>
        </div>
      </div>
    </aside>
  );
}
