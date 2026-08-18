import { Bell, Plus, ChevronDown } from 'lucide-react';
import type { Role } from '@/data/roles';

type TopbarProps = {
  role: Role;
};

export default function Topbar({ role }: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 px-5 lg:px-8 py-4 border-b border-[var(--color-border)] bg-[rgba(8,11,20,0.55)] backdrop-blur-xl">
      <div className="min-w-0">
        <h1 className="text-lg font-semibold tracking-tight text-[var(--color-ink)] truncate">
          My Talent
        </h1>
        <p className="text-xs text-[var(--color-ink-faint)] hidden sm:block">
          {role.label} mode · AI-assisted candidate matching · 17 Aug 2026
        </p>
      </div>

      <div className="ml-auto flex items-center gap-2.5">
        <button className="relative grid place-items-center w-9 h-9 rounded-lg border border-[var(--color-border)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-border-strong)] hover:-translate-y-0.5 transition-all duration-[var(--motion-fast)]">
          <Bell className="w-[18px] h-[18px]" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-signal-pulse" />
        </button>
        <button className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-br from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 shadow-lg shadow-blue-500/25 hover:shadow-cyan-500/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-[var(--motion-fast)]">
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Search</span>
        </button>
        <button className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-border-strong)] hover:-translate-y-0.5 active:scale-95 transition-all duration-[var(--motion-fast)]">
          <div
            className="grid place-items-center w-7 h-7 rounded-full text-white text-xs font-medium"
            style={{ background: `linear-gradient(135deg, ${role.accent}, ${role.accent}cc)` }}
          >
            RM
          </div>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}