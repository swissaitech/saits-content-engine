"use client";

import { Search, Bell, Moon } from "lucide-react";

export function TopBar() {
  return (
    <header className="h-[var(--topbar-h)] flex items-center gap-[var(--space-4)] px-[28px] border-b border-[var(--border-soft)]">
      <div className="relative flex-1 max-w-[520px]">
        <Search
          className="absolute left-[14px] top-1/2 -translate-y-1/2 w-[14px] h-[14px] text-[var(--ink-soft)]"
          strokeWidth={2}
        />
        <input
          type="text"
          placeholder="Suchen…"
          className="w-full bg-[var(--surface-low)] border border-[var(--border-soft)] rounded-full h-[34px] pl-[36px] pr-[14px] text-[13px] text-[var(--ink)] outline-none placeholder:text-[var(--ink-faint)] transition-colors duration-150 focus:border-[var(--rust)]"
          style={{ fontFamily: "var(--font-body)" }}
        />
      </div>

      <div className="ml-auto flex items-center gap-[14px]">
        <button className="w-[22px] h-[22px] inline-flex items-center justify-center text-[var(--ink-mid)] cursor-pointer bg-transparent border-0 p-0 opacity-70 hover:opacity-100 transition-opacity duration-100 relative">
          <Bell className="w-[16px] h-[16px]" strokeWidth={1.5} />
          <span className="absolute top-[1px] right-[1px] w-[5px] h-[5px] rounded-full bg-[var(--rust)]" />
        </button>
        <button className="w-[22px] h-[22px] inline-flex items-center justify-center text-[var(--ink-mid)] cursor-pointer bg-transparent border-0 p-0 opacity-70 hover:opacity-100 transition-opacity duration-100">
          <Moon className="w-[16px] h-[16px]" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}
