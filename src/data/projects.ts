export type ProjectStatus = 'Candidate' | 'In progress' | 'Completed'

export interface Project {
  id: string
  title: string
  summary: string
  status: ProjectStatus
  featured: boolean
  problem: string
  role: string
  approach: string
  stack: string[]
  repoUrl?: string
  demoUrl?: string
  highlights: string[]
  needsConfirmation: boolean
}

export const projects: Project[] = [
  {
    id: 'blockcred',
    title: 'BlockCred',
    summary: 'Blockchain-based academic certificate verification.',
    status: 'Candidate',
    featured: false,
    problem: '[NEEDS CONFIRMATION]',
    role: '[NEEDS CONFIRMATION]',
    approach: '[NEEDS CONFIRMATION]',
    stack: ['Ethereum / Polygon testnets', 'IPFS'],
    repoUrl: undefined,
    demoUrl: undefined,
    highlights: ['[NEEDS CONFIRMATION]'],
    needsConfirmation: true,
  },
  {
    id: 'cameroon-coast',
    title: 'Cameroon Coast',
    summary: 'AIS and ocean-data analysis.',
    status: 'Candidate',
    featured: false,
    problem: '[NEEDS CONFIRMATION]',
    role: '[NEEDS CONFIRMATION]',
    approach: '[NEEDS CONFIRMATION]',
    stack: ['AIS / ocean-data analysis'],
    repoUrl: undefined,
    demoUrl: undefined,
    highlights: ['Dataset shape: 889,047 rows x 26 columns'],
    needsConfirmation: true,
  },
  {
    id: 'smart-campus-navigator',
    title: 'Smart Campus Navigator',
    summary: 'A campus navigation concept using React.js and Node.js.',
    status: 'Candidate',
    featured: false,
    problem: '[NEEDS CONFIRMATION]',
    role: '[NEEDS CONFIRMATION]',
    approach: '[NEEDS CONFIRMATION]',
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'AI/ML concept'],
    repoUrl: undefined,
    demoUrl: undefined,
    highlights: ['[NEEDS CONFIRMATION]'],
    needsConfirmation: true,
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    summary: 'A web-based student management candidate project.',
    status: 'Candidate',
    featured: false,
    problem: '[NEEDS CONFIRMATION]',
    role: '[NEEDS CONFIRMATION]',
    approach: '[NEEDS CONFIRMATION]',
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    repoUrl: undefined,
    demoUrl: undefined,
    highlights: ['[NEEDS CONFIRMATION]'],
    needsConfirmation: true,
  },
]
