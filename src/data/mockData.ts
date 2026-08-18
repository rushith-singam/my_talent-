export type Candidate = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  match: number;
  status: 'New' | 'Shortlisted' | 'Interview' | 'Offer';
  skills: string[];
  experience: string;
  location: string;
};

export type JobMatch = {
  id: string;
  title: string;
  company: string;
  candidates: number;
  match: number;
  posted: string;
};

export const candidates: Candidate[] = [
  {
    id: 'c1',
    name: 'Amelia Chen',
    role: 'Senior Frontend Engineer',
    avatar: 'AC',
    match: 96,
    status: 'Shortlisted',
    skills: ['React', 'TypeScript', 'GraphQL'],
    experience: '7 yrs',
    location: 'Remote · Singapore',
  },
  {
    id: 'c2',
    name: 'Marcus Okafor',
    role: 'ML Engineer',
    avatar: 'MO',
    match: 92,
    status: 'Interview',
    skills: ['Python', 'PyTorch', 'MLOps'],
    experience: '5 yrs',
    location: 'London, UK',
  },
  {
    id: 'c3',
    name: 'Priya Nair',
    role: 'Product Designer',
    avatar: 'PN',
    match: 89,
    status: 'New',
    skills: ['Figma', 'Design Systems', 'UX Research'],
    experience: '6 yrs',
    location: 'Bengaluru, IN',
  },
  {
    id: 'c4',
    name: 'Jonas Berg',
    role: 'Staff Backend Engineer',
    avatar: 'JB',
    match: 84,
    status: 'Offer',
    skills: ['Go', 'Kubernetes', 'PostgreSQL'],
    experience: '9 yrs',
    location: 'Stockholm, SE',
  },
  {
    id: 'c5',
    name: 'Sofia Ramos',
    role: 'Data Analyst',
    avatar: 'SR',
    match: 78,
    status: 'New',
    skills: ['SQL', 'Tableau', 'dbt'],
    experience: '4 yrs',
    location: 'Remote · Lisbon',
  },
];

export const jobMatches: JobMatch[] = [
  { id: 'j1', title: 'Senior Frontend Engineer', company: 'Northwind Labs', candidates: 128, match: 96, posted: '2d ago' },
  { id: 'j2', title: 'ML Engineer', company: 'Helio AI', candidates: 64, match: 92, posted: '5d ago' },
  { id: 'j3', title: 'Product Designer', company: 'Cadence', candidates: 47, match: 89, posted: '1d ago' },
];

export const skillDistribution = [
  { skill: 'React', value: 88 },
  { skill: 'TypeScript', value: 76 },
  { skill: 'Python', value: 71 },
  { skill: 'Node.js', value: 64 },
  { skill: 'GraphQL', value: 52 },
  { skill: 'AWS', value: 48 },
];

export const pipelineStages = [
  { stage: 'Applied', count: 1284 },
  { stage: 'Screening', count: 642 },
  { stage: 'Interview', count: 218 },
  { stage: 'Offer', count: 74 },
  { stage: 'Hired', count: 39 },
];
