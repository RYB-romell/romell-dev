export type SkillProficiency =
  | 'Used in projects'
  | 'Familiar'

export interface SkillCategory {
  id: string
  title: string
  proficiency: SkillProficiency
  skills: string[]
  needsVerification?: boolean
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    proficiency: 'Used in projects',
    skills: ['Python', 'JavaScript', 'HTML & CSS', 'SQL', 'PHP', 'Dart', 'Solidity'],
  },
  {
    id: 'languages-familiar',
    title: 'Programming Languages',
    proficiency: 'Familiar',
    skills: ['TypeScript', 'Java', 'C', 'R'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    proficiency: 'Used in projects',
    skills: ['React.js', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'frontend-familiar',
    title: 'Frontend',
    proficiency: 'Familiar',
    skills: ['Vue.js', 'Next.js'],
  },
  {
    id: 'backend-mobile',
    title: 'Backend & Mobile',
    proficiency: 'Used in projects',
    skills: ['Node.js', 'Express.js', 'Flutter', 'REST APIs', 'JWT & bcrypt'],
  },
  {
    id: 'data-ml',
    title: 'Data & Machine Learning',
    proficiency: 'Used in projects',
    skills: ['Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
  },
  {
    id: 'databases-auth',
    title: 'Databases & Auth',
    proficiency: 'Used in projects',
    skills: ['PostgreSQL (Supabase)', 'MySQL', 'Firebase Authentication', 'Cloud Firestore'],
  },
  {
    id: 'devtools-web3',
    title: 'Dev Tools, Web3 & Deployment',
    proficiency: 'Used in projects',
    skills: ['Git', 'GitHub', 'Docker', 'Vercel', 'Railway', 'Ethereum Sepolia', 'ethers.js', 'MetaMask'],
  },
]

export const currentlyExploring = [
  'Cloud Architecture (AWS)',
  'Linux & DevOps Automation',
  'TypeScript Full-Stack Workflows',
]
