import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle2, FileText, Sparkles } from 'lucide-react';

/**
 * ProcessingAnimation — Professional contextual loading/processing animation.
 * Shows a sequence of meaningful progress steps instead of a generic spinner.
 */

export type ProcessingStep = {
  label: string;
  icon?: 'file' | 'sparkles' | 'check';
};

type ProcessingAnimationProps = {
  steps: ProcessingStep[];
  activeIndex: number;
  title?: string;
};

const STEP_ICONS = {
  file: FileText,
  sparkles: Sparkles,
  check: CheckCircle2,
};

export default function ProcessingAnimation({ steps, activeIndex, title }: ProcessingAnimationProps) {
  return (
    <div className="w-full max-w-md mx-auto">
      {title && (
        <div className="text-center mb-5">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink)]"
          >
            <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
            {title}
          </motion.div>
        </div>
      )}

      <div className="space-y-3">
        {steps.map((step, i) => {
          const Icon = STEP_ICONS[step.icon ?? 'file'];
          const isActive = i === activeIndex;
          const isComplete = i < activeIndex;
          const isPending = i > activeIndex;

          return (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 ${
                isActive
                  ? 'bg-[rgba(59,130,246,0.1)] border-[rgba(59,130,246,0.3)]'
                  : isComplete
                  ? 'bg-[rgba(16,185,129,0.08)] border-[rgba(16,185,129,0.2)]'
                  : 'bg-[rgba(255,255,255,0.02)] border-[var(--color-border)]'
              }`}
            >
              <div className="relative shrink-0">
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-blue-400/30 animate-ping" />
                )}
                <div
                  className={`relative grid place-items-center w-8 h-8 rounded-lg ${
                    isActive
                      ? 'bg-blue-500/20 text-blue-400'
                      : isComplete
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-[rgba(255,255,255,0.05)] text-[var(--color-ink-faint)]'
                  }`}
                >
                  {isComplete ? (
                    <CheckCircle2 className="w-4 h-4 animate-check-pop" />
                  ) : (
                    <Icon className={`w-4 h-4 ${isActive ? 'animate-signal-pulse' : ''}`} />
                  )}
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div
                  className={`text-sm font-medium truncate ${
                    isComplete
                      ? 'text-emerald-400'
                      : isActive
                      ? 'text-[var(--color-ink)]'
                      : 'text-[var(--color-ink-faint)]'
                  }`}
                >
                  {step.label}
                </div>
                {isActive && (
                  <div className="mt-1.5 h-0.5 rounded-full bg-[rgba(59,130,246,0.2)] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                    />
                  </div>
                )}
              </div>

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    className="shrink-0"
                  >
                    <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}