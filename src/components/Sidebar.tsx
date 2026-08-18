import {
  LayoutDashboard,
  Users,
  Briefcase,
  BarChart3,
  Sparkles,
  Settings,
  LifeBuoy,
  Search,
  LogOut,
} from 'lucide-react';
import type { Role } from '@/data/roles';

const nav = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Users, label: 'Candidates' },
  { icon: Briefcase, label: 'Jobs' },
  { icon: Sparkles, label: 'AI Matching' },
  { icon: BarChart3, label: 'Analytics' },
];

const secondary = [
  { icon: Settings, label: 'Settings' },
  { icon: LifeBuoy, label: 'Support' },
];

type SidebarProps = {
  role: Role;
  onLogout: () => void;
};

export default function Sidebar({ role, onLogout }: SidebarProps) {
  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col gap-2 px-4 py-6 border-r border-[var(--color-border)] bg-[rgba(8,11,20,0.55)] backdrop-blur-xl">
      <div className="flex items-center gap-2.5 px-2 mb-6">
        <div className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/30">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div className="leading-tight">
          <div className="font-semibold tracking-tight text-[var(--color-ink)]">My-Talent</div>
          <div className="text-[11px] text-[var(--color-ink-faint)]">AI Recruitment</div>
        </div>
      </div>

      <div className="relative mb-2">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-ink-faint)]" />
        <input
          type="text"
          placeholder="Search…"
          className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-[rgba(255,255,255,0.04)] border border-[var(--color-border)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] outline-none focus:border-[var(--color-border-strong)] focus:bg-[rgba(255,255,255,0.06)] focus:shadow-[0_0_0_3px_rgba(59,130,246,0.08)] transition-all duration-[var(--motion-fast)]"
        />
      </div>

      <nav className="flex flex-col gap-1 mt-2">
        {nav.map((item) => (
          <button
            key={item.label}
            className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-[var(--motion-fast)] ${
              item.active
                ? 'bg-[rgba(59,130,246,0.14)] text-[var(--color-ink)] border border-[rgba(59,130,246,0.25)]'
                : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[rgba(255,255,255,0.04)] border border-transparent'
            }`}
          >
            <item.icon className="w-[18px] h-[18px] transition-transform duration-[var(--motion-fast)] group-hover:scale-110" />
            {item.label}
            {/* Subtle underline on hover */}
            <span
              className={`absolute bottom-1 left-3 right-3 h-px bg-gradient-to-r from-blue-400/60 to-cyan-400/60 transition-all duration-[var(--motion-fast)] ${
                item.active ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
              }`}
            />
          </button>
        ))}
      </nav>

      {/* Role badge */}
      <div
        className="mt-2 flex items-center gap-2 px-3 py-2 rounded-lg border"
        style={{
          borderColor: `${role.accent}33`,
          background: `${role.accent}0d`,
        }}
      >
        <span className="text-base">{role.icon}</span>
        <div className="leading-tight">
          <div className="text-sm text-[var(--color-ink)]">{role.label}</div>
          <div className="text-[10px] text-[var(--color-ink-faint)]">Active role</div>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-1">
        {secondary.map((item) => (
          <button
            key={item.label}
            className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[rgba(255,255,255,0.04)] transition-all duration-[var(--motion-fast)]"
          >
            <item.icon className="w-[18px] h-[18px] transition-transform duration-[var(--motion-fast)] group-hover:scale-110" />
            {item.label}
          </button>
        ))}
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[var(--color-ink-muted)] hover:text-red-400 hover:bg-red-500/10 transition-all duration-[var(--motion-fast)]"
        >
          <LogOut className="w-[18px] h-[18px] transition-transform duration-[var(--motion-fast)] group-hover:scale-110" />
          Sign out
        </button>
        <div className="mt-3 flex items-center gap-3 px-2 py-2 rounded-lg">
          <div
            className="grid place-items-center w-9 h-9 rounded-full text-white text-sm font-medium"
            style={{ background: `linear-gradient(135deg, ${role.accent}, ${role.accent}cc)` }}
          >
            RM
          </div>
          <div className="leading-tight">
            <div className="text-sm text-[var(--color-ink)]">Riley Morgan</div>
            <div className="text-[11px] text-[var(--color-ink-faint)]">{role.label}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}