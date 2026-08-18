import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, LogIn, UserPlus, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { roles, type RoleId } from '@/data/roles';
import AICharacter from './AICharacter';

type LoginPageProps = {
  onLogin: (role: RoleId) => void;
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 200, damping: 20 } },
};

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<RoleId | null>(null);
  const [hoveredRole, setHoveredRole] = useState<RoleId | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const activeRole = roles.find((r) => r.id === (selectedRole ?? hoveredRole ?? 'candidate')) ?? roles[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedRole) return;
    setSubmitting(true);
    setTimeout(() => onLogin(selectedRole), 800);
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center gap-2.5 px-6 lg:px-10 py-5">
          <div className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="font-semibold tracking-tight text-[var(--color-ink)]">My-Talent</div>
            <div className="text-[11px] text-[var(--color-ink-faint)]">AI Recruitment Platform</div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 px-6 lg:px-10 py-6 lg:py-10">
          {/* Left side - role selection */}
          <div className="w-full max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
                Welcome to{' '}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  My-Talent
                </span>
              </h1>
              <p className="text-sm text-[var(--color-ink-muted)] mt-1.5">
                Select your role to continue — powered by AI for every hiring need.
              </p>
            </motion.div>

            {/* Role cards grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              {roles.map((role) => (
                <motion.button
                  key={role.id}
                  variants={cardVariants}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onMouseEnter={() => setHoveredRole(role.id)}
                  onMouseLeave={() => setHoveredRole(null)}
                  onClick={() => setSelectedRole(role.id)}
                  className={`relative group rounded-2xl p-4 text-left transition-all duration-300 border backdrop-blur-xl ${
                    selectedRole === role.id
                      ? 'bg-[rgba(59,130,246,0.14)] border-blue-400/40 shadow-lg shadow-blue-500/20'
                      : 'bg-[rgba(10,16,32,0.6)] border-[var(--color-border)] hover:border-[var(--color-border-strong)]'
                  }`}
                  style={selectedRole === role.id ? { boxShadow: `0 0 30px -5px ${role.glow}` } : undefined}
                >
                  {/* Icon */}
                  <div
                    className={`w-10 h-10 rounded-xl grid place-items-center text-xl mb-3 bg-gradient-to-br ${role.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110`}
                    style={{ boxShadow: `0 4px 20px -4px ${role.glow}` }}
                  >
                    {role.icon}
                  </div>

                  {/* Label */}
                  <div className="font-medium text-sm text-[var(--color-ink)]">{role.label}</div>

                  {/* Selected check */}
                  <AnimatePresence>
                    {selectedRole === role.id && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                        className="absolute top-3 right-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              ))}
            </motion.div>

            {/* Selected role description */}
            <AnimatePresence mode="wait">
              {selectedRole && (
                <motion.div
                  key={`desc-${selectedRole}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5"
                >
                  <div className="glass rounded-2xl p-4 flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-xl grid place-items-center text-base shrink-0 bg-gradient-to-br"
                      style={{ background: `linear-gradient(135deg, ${activeRole.accent}33, ${activeRole.accent}11)` }}
                    >
                      {activeRole.icon}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[var(--color-ink)]">{activeRole.label}</div>
                      <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">{activeRole.description}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {activeRole.features.map((f) => (
                          <span
                            key={f}
                            className="px-2 py-0.5 rounded-full text-[10px] border"
                            style={{
                              color: activeRole.accent,
                              borderColor: `${activeRole.accent}44`,
                              background: `${activeRole.accent}11`,
                            }}
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Login / Signup form */}
            <AnimatePresence mode="wait">
              {selectedRole && (
                <motion.form
                  key={`form-${selectedRole}-${isSignup}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  className="mt-6 glass rounded-2xl p-6"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div className="relative flex-1">
                      <button
                        type="button"
                        onClick={() => setIsSignup(false)}
                        className={`w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border ${
                          !isSignup
                            ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white border-transparent shadow-lg shadow-blue-500/25'
                            : 'bg-transparent text-[var(--color-ink-muted)] border-[var(--color-border)] hover:text-[var(--color-ink)]'
                        }`}
                      >
                        Login
                      </button>
                    </div>
                    <div className="flex-1">
                      <button
                        type="button"
                        onClick={() => setIsSignup(true)}
                        className={`w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex ${
                          isSignup
                            ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                            : 'bg-transparent text-[var(--color-ink-muted)] border border-[var(--color-border)] hover:text-[var(--color-ink)]'
                        }`}
                      >
                        Create Account
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {isSignup && (
                      <div>
                        <label className="block text-xs text-[var(--color-ink-muted)] mb-1.5">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          placeholder="e.g. Alex Johnson"
                          className="w-full px-4 py-3 rounded-xl text-sm bg-[rgba(255,255,255,0.04)] border border-[var(--color-border)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] outline-none focus:border-blue-500/50 focus:bg-[rgba(255,255,255,0.06)] transition-all duration-200"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs text-[var(--color-ink-muted)] mb-1.5">
                        Email address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="you@company.com"
                        className="w-full px-3 py-3 rounded-xl text-sm bg-[rgba(255,255,255,0.04)] border border-[var(--color-border)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] outline-none focus:border-blue-500/50 transition-all duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-[var(--color-ink-muted)] mb-1.5">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          minLength={6}
                          placeholder="••••••••"
                          className="w-full px-3 py-3 pr-10 rounded-xl text-sm bg-[rgba(255,255,255,0.04)] border border-[var(--color-border)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] outline-none focus:border-blue-500/50 transition-all duration-200"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-faint)] hover:text-[var(--color-ink-muted)] transition-colors"
                          aria-label="Toggle password visibility"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-br from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 shadow-lg shadow-blue-500/30 hover:shadow-cyan-500/30 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Preparing your {activeRole.label} dashboard...
                        </>
                      ) : (
                        <>
                          {isSignup ? (
                            <>
                              <UserPlus className="w-4 h-4" />
                              Create {activeRole.label} Account
                            </>
                          ) : (
                            <>
                              <LogIn className="w-4 h-4" />
                              Sign in as {activeRole.label}
                            </>
                          )}
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right side - AI character */}
          <div className="w-full max-w-md hidden md:flex lg:max-w-lg flex-col items-center justify-center lg:mr-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`char-${activeRole.id}`}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -8 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="flex flex-col items-center"
              >
                <AICharacter role={activeRole} size="lg" />

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.3 }}
                  className="mt-5 text-center glass rounded-2xl px-5 py-3.5 max-w-sm"
                  style={{ borderColor: `${activeRole.accent}33` }}
                >
                  <div className="text-sm text-[var(--color-ink)] font-medium">
                    {activeRole.greeting}
                  </div>
                  <motion.div
                    key={`chat-${activeRole.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-2 text-left"
                  >
                    {activeRole.features.slice(0, 2).map((f) => (
                      <div key={f} className="flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
                        <span className="w-1 h-1 rounded-full" style={{ background: activeRole.accent }} />
                        {f}
                      </div>
                    ))}
                  </motion.div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}