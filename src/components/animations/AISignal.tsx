import { motion } from 'framer-motion';

/**
 * AISignal — Reusable AI status indicator with states.
 * Subtle pulse + gradient signal appropriate for professional AI platforms.
 */

type AISignalProps = {
  state?: 'ready' | 'processing' | 'matching' | 'complete' | 'error';
  label?: string;
  size?: 'sm' | 'md';
};

const STATE_CONFIG: Record<string, { color: string; bg: string; border: string; animation?: string }> = {
  ready: { color: '#10b981', bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.25)' },
  processing: { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.25)', animation: 'animate-signal-pulse' },
  matching: { color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.25)', animation: 'animate-signal-pulse' },
  complete: { color: '#10b981', bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.25)' },
  error: { color: '#ef4444', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.25)' },
};

const STATE_LABEL: Record<string, string> = {
  ready: 'AI Ready',
  processing: 'AI Processing',
  matching: 'AI Matching',
  complete: 'AI Complete',
  error: 'AI Error',
};

export default function AISignal({ state = 'ready', label, size = 'md' }: AISignalProps) {
  const config = STATE_CONFIG[state] ?? STATE_CONFIG.ready;
  const text = label ?? STATE_LABEL[state] ?? state;

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${size === 'sm' ? 'text-[11px]' : 'text-xs'}`}
      style={{
        background: config.bg,
        borderColor: config.border,
        color: config.color,
      }}
    >
      <span
        className={`relative flex h-2 w-2 ${config.animation ?? ''}`}
        style={{ color: config.color }}
      >
        <span
          className="absolute inline-flex h-full w-full rounded-full opacity-60"
          style={{ background: config.color }}
        />
      </span>
      <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: config.color }} />
      <span className="font-medium" style={{ color: config.color }}>
        {text}
      </span>
    </motion.div>
  );
}