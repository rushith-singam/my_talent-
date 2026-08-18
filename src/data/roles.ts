export type RoleId =
  | 'candidate'
  | 'recruiter'
  | 'admin'
  | 'hr'
  | 'interviewer'
  | 'company'
  | 'freelancer';

export type Role = {
  id: RoleId;
  label: string;
  icon: string;
  description: string;
  greeting: string;
  chatPrompt: string;
  accent: string;
  gradient: string;
  glow: string;
  features: string[];
};

export const roles: Role[] = [
  {
    id: 'candidate',
    label: 'Candidate',
    icon: '👤',
    description: 'Discover job opportunities and let AI match you with the perfect role.',
    greeting: 'Hi! Ready to explore job opportunities? Select Candidate to continue.',
    chatPrompt: 'Looking for jobs',
    accent: '#3b82f6',
    gradient: 'from-blue-500 to-cyan-400',
    glow: 'rgba(59,130,246,0.45)',
    features: ['AI job matching', 'Profile optimization', 'Application tracking', 'Interview prep'],
  },
  {
    id: 'recruiter',
    label: 'Recruiter',
    icon: '💼',
    description: 'Source top talent and manage your hiring pipeline with AI assistance.',
    greeting: 'Welcome! Let’s find the best talent for your team.',
    chatPrompt: 'I am hiring',
    accent: '#8b5cf6',
    gradient: 'from-violet-500 to-purple-400',
    glow: 'rgba(139,92,246,0.45)',
    features: ['Talent sourcing', 'Candidate ranking', 'Automated screening', 'Offer management'],
  },
  {
    id: 'admin',
    label: 'Admin',
    icon: '⚙️',
    description: 'System control mode activated. Manage platform settings efficiently.',
    greeting: 'System control mode activated. Manage platform settings efficiently.',
    chatPrompt: 'Platform settings',
    accent: '#06b6d4',
    gradient: 'from-cyan-500 to-teal-400',
    glow: 'rgba(6,182,212,0.45)',
    features: ['Platform control', 'User management', 'Security & compliance', 'Configuration'],
  },
  {
    id: 'hr',
    label: 'HR Manager',
    icon: '🤝',
    description: 'Manage hiring pipelines and candidate workflows with ease.',
    greeting: 'Manage hiring pipelines and candidate workflows with ease.',
    chatPrompt: 'Manage hiring workflow',
    accent: '#f59e0b',
    gradient: 'from-amber-500 to-orange-400',
    glow: 'rgba(245,158,11,0.45)',
    features: ['Hiring pipelines', 'Candidate workflows', 'Team collaboration', 'Offer management'],
  },
  {
    id: 'interviewer',
    label: 'Interviewer',
    icon: '📋',
    description: 'Evaluate candidates and conduct structured interviews.',
    greeting: 'Evaluate candidates and conduct structured interviews.',
    chatPrompt: 'Conduct interviews',
    accent: '#ec4899',
    gradient: 'from-pink-500 to-rose-400',
    glow: 'rgba(236,72,153,0.45)',
    features: ['Structured interviews', 'Evaluation forms', 'Scorecards', 'Feedback tools'],
  },
  {
    id: 'company',
    label: 'Company',
    icon: '🏢',
    description: 'Scale your hiring process across teams and departments.',
    greeting: 'Scale your hiring process across teams and departments.',
    chatPrompt: 'Company hiring',
    accent: '#10b981',
    gradient: 'from-emerald-500 to-green-400',
    glow: 'rgba(16,185,129,0.45)',
    features: ['Team hiring', 'Multi-role management', 'Employer branding', 'Analytics'],
  },
  {
    id: 'freelancer',
    label: 'Freelancer',
    icon: '💻',
    description: 'Find flexible opportunities and contract-based work.',
    greeting: 'Find flexible opportunities and contract-based work.',
    chatPrompt: 'Find freelance work',
    accent: '#6366f1',
    gradient: 'from-indigo-500 to-blue-400',
    glow: 'rgba(99,102,241,0.45)',
    features: ['Contract matching', 'Project discovery', 'Rate benchmarks', 'Flexible work'],
  },
];

export const roleById = (id: RoleId): Role => roles.find((r) => r.id === id) ?? roles[0];