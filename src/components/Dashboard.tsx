import { motion } from 'framer-motion';
import {
  Users,
  Briefcase,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  candidates,
  jobMatches,
  skillDistribution,
  pipelineStages,
} from '@/data/mockData';
import type { Role } from '@/data/roles';
import AISignal from '@/components/animations/AISignal';

type DashboardProps = {
  role: Role;
};

const stats = [
  { label: 'Active Candidates', value: '1,284', delta: '+12.4%', up: true, icon: Users, accent: 'from-blue-500/20 to-blue-500/5', ring: 'text-blue-400' },
  { label: 'Open Roles', value: '38', delta: '+3', up: true, icon: Briefcase, accent: 'from-cyan-500/20 to-cyan-500/5', ring: 'text-cyan-400' },
  { label: 'Avg Match Score', value: '87%', delta: '+2.1%', up: true, icon: TrendingUp, accent: 'from-emerald-500/20 to-emerald-500/5', ring: 'text-emerald-400' },
  { label: 'Time to Hire', value: '14d', delta: '-1.8d', up: false, icon: Clock, accent: 'from-violet-500/20 to-violet-500/5', ring: 'text-violet-400' },
];

const statusStyles: Record<string, string> = {
  New: 'bg-slate-500/15 text-slate-300 border-slate-400/20',
  Shortlisted: 'bg-blue-500/15 text-blue-300 border-blue-400/25',
  Interview: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
  Offer: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
};

function StatCard({ s }: { s: (typeof stats)[number] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 180, damping: 20 }}
      whileHover={{ y: -3, scale: 1.01 }}
      className="glass rounded-2xl p-5 transition-all duration-[var(--motion-normal)]"
    >
      <div className="flex items-start justify-between">
        <div className={`grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br ${s.accent} border border-white/5`}>
          <s.icon className={`w-5 h-5 ${s.ring}`} />
        </div>
        <button className="text-[var(--color-ink-faint)] hover:text-[var(--color-ink-muted)] transition-colors">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
      <div className="mt-4">
        <div className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">{s.value}</div>
        <div className="text-xs text-[var(--color-ink-faint)] mt-0.5">{s.label}</div>
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-xs">
        {s.up ? (
          <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
        ) : (
          <ArrowDownRight className="w-3.5 h-3.5 text-emerald-400" />
        )}
        <span className="text-emerald-400">{s.delta}</span>
        <span className="text-[var(--color-ink-faint)]">vs last month</span>
      </div>
    </motion.div>
  );
}

function MatchRing({ value }: { value: number }) {
  const r = 18;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative grid place-items-center w-12 h-12">
      <svg className="w-12 h-12 -rotate-90" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r={r} fill="none" stroke="rgba(120,150,200,0.15)" strokeWidth="3" />
        <circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute text-[11px] font-medium text-[var(--color-ink)]">{value}</span>
    </div>
  );
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 160, damping: 22 } },
};

export default function Dashboard({ role }: DashboardProps) {
  const maxSkill = Math.max(...skillDistribution.map((s) => s.value));

  return (
    <div className="px-5 lg:px-8 py-6 space-y-6">
      {/* Role greeting banner */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="glass rounded-2xl p-6 relative overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background: `radial-gradient(60% 100% at 80% 20%, ${role.accent} 0%, transparent 60%)`,
          }}
        />
        <div className="relative flex items-center gap-4">
          <motion.div
            initial={{ scale: 0, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 15, delay: 0.1 }}
            className="grid place-items-center w-12 h-12 rounded-2xl text-2xl shrink-0"
            style={{
              background: `linear-gradient(135deg, ${role.accent}2a, ${role.accent}11)`,
              border: `1px solid ${role.accent}33`,
              boxShadow: `0 0 24px -4px ${role.glow}`,
            }}
          >
            {role.icon}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-base font-semibold text-[var(--color-ink)]">
              {role.greeting}
            </h2>
            <p className="text-xs text-[var(--color-ink-faint)] mt-0.5">
              {role.label} workspace · AI-powered insights tailored for you
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="ml-auto hidden sm:flex items-center gap-3"
          >
            <AISignal state="ready" size="sm" />
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium text-white transition-all duration-[var(--motion-fast)]"
              style={{ background: `linear-gradient(135deg, ${role.accent}, ${role.accent}cc)` }}
            >
              <Sparkles className="w-4 h-4" />
              AI Insights
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {stats.map((s) => (
          <motion.div key={s.label} variants={fadeUp}>
            <StatCard s={s} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 xl:grid-cols-3 gap-6"
      >
        <motion.div variants={fadeUp} className="glass rounded-2xl p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[var(--color-ink)]">Top Candidate Matches</h2>
              <p className="text-xs text-[var(--color-ink-faint)] mt-0.5">Ranked by AI match score</p>
            </div>
            <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">View all</button>
          </div>
          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="text-left text-xs text-[var(--color-ink-faint)] border-b border-[var(--color-border)]">
                  <th className="font-medium px-3 py-2.5">Candidate</th>
                  <th className="font-medium px-3 py-2.5">Match</th>
                  <th className="font-medium px-3 py-2.5">Skills</th>
                  <th className="font-medium px-3 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((c) => (
                  <tr
                    key={c.id}
                    className="border-b border-[var(--color-border)] last:border-0 hover:bg-[rgba(255,255,255,0.03)] transition-colors"
                  >
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-3">
                        <div className="grid place-items-center w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-indigo-500 text-white text-xs font-medium shrink-0">
                          {c.avatar}
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-[var(--color-ink)] truncate">{c.name}</div>
                          <div className="text-xs text-[var(--color-ink-faint)] truncate">{c.role} · {c.experience}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="animate-match-pulse" style={{ animationDelay: `${candidates.indexOf(c) * 0.3}s` }}>
                        <MatchRing value={c.match} />
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex flex-wrap gap-1.5 max-w-[200px]">
                        {c.skills.map((sk) => (
                          <span
                            key={sk}
                            className="px-2 py-0.5 rounded-md text-[11px] bg-[rgba(59,130,246,0.12)] text-blue-300 border border-blue-400/15"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`px-2.5 py-1 rounded-md text-xs border ${statusStyles[c.status]}`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[var(--color-ink)]">Active Job Matches</h2>
            <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Manage</button>
          </div>
          <div className="space-y-3">
            {jobMatches.map((j) => (
              <div
                key={j.id}
                className="p-4 rounded-xl bg-[rgba(255,255,255,0.025)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-[var(--motion-normal)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-medium text-[var(--color-ink)] text-sm truncate">{j.title}</div>
                    <div className="text-xs text-[var(--color-ink-faint)] mt-0.5">{j.company} · {j.posted}</div>
                  </div>
                  <div className="grid place-items-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/15 to-cyan-500/10 border border-white/5 shrink-0">
                    <span className="text-sm font-semibold text-cyan-300">{j.match}%</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-[var(--color-ink-faint)]">{j.candidates} candidates</span>
                  <div className="flex-1 mx-3 h-1 rounded-full bg-[rgba(120,150,200,0.12)] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${role.accent}, #22d3ee)` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${j.match}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                  <button className="text-blue-400 hover:text-blue-300">Open</button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <motion.div variants={fadeUp} className="glass rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] mb-1">Skill Distribution</h2>
          <p className="text-xs text-[var(--color-ink-faint)] mb-5">Across active candidate pool</p>
          <div className="space-y-3.5">
            {skillDistribution.map((s) => (
              <div key={s.skill}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[var(--color-ink-muted)]">{s.skill}</span>
                  <span className="text-[var(--color-ink-faint)]">{s.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-[rgba(120,150,200,0.10)] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${role.accent}, #22d3ee)` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(s.value / maxSkill) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="glass rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] mb-1">Hiring Pipeline</h2>
          <p className="text-xs text-[var(--color-ink-faint)] mb-5">Candidate flow this quarter</p>
          <div className="flex items-end justify-between gap-2 h-44">
            {pipelineStages.map((p) => {
              const max = Math.max(...pipelineStages.map((x) => x.count));
              const h = (p.count / max) * 100;
              return (
                <div key={p.stage} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="text-xs text-[var(--color-ink-muted)] opacity-0 group-hover:opacity-100 transition-opacity">
                    {p.count.toLocaleString()}
                  </div>
                  <div className="relative w-full flex-1 flex items-end">
                    <motion.div
                      className="w-full rounded-t-lg border border-white/5"
                      style={{
                        background: `linear-gradient(to top, ${role.accent}66, ${role.accent}cc)`,
                      }}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                      whileHover={{ opacity: 0.85 }}
                    />
                  </div>
                  <div className="text-[11px] text-[var(--color-ink-faint)] text-center leading-tight">
                    {p.stage}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}