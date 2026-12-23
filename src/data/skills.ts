import type { LocalizedText } from '../i18n/translations'

export type SkillProficiency =
  | 'Used in projects'
  | 'Familiar'

export interface SkillCategory {
  id: string
  title: string
  proficiency: SkillProficiency
  skills: string[]
  needsVerification?: boolean
  localized: {
    title: LocalizedText
    proficiency: LocalizedText
    skills: Record<'en' | 'fr', string[]>
  }
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    proficiency: 'Used in projects',
    skills: ['Python', 'JavaScript', 'HTML & CSS', 'SQL', 'PHP', 'Dart', 'Solidity'],
    localized: {
      title: { en: 'Programming Languages', fr: 'Langages de programmation' },
      proficiency: { en: 'Used in projects', fr: 'Utilisé dans des projets' },
      skills: {
        en: ['Python', 'JavaScript', 'HTML & CSS', 'SQL', 'PHP', 'Dart', 'Solidity'],
        fr: ['Python', 'JavaScript', 'HTML & CSS', 'SQL', 'PHP', 'Dart', 'Solidity'],
      },
    },
  },
  {
    id: 'languages-familiar',
    title: 'Programming Languages',
    proficiency: 'Familiar',
    skills: ['TypeScript', 'Java', 'C', 'R'],
    localized: {
      title: { en: 'Programming Languages', fr: 'Langages de programmation' },
      proficiency: { en: 'Familiar', fr: 'Connaissances' },
      skills: {
        en: ['TypeScript', 'Java', 'C', 'R'],
        fr: ['TypeScript', 'Java', 'C', 'R'],
      },
    },
  },
  {
    id: 'frontend',
    title: 'Frontend',
    proficiency: 'Used in projects',
    skills: ['React.js', 'Tailwind CSS', 'Bootstrap'],
    localized: {
      title: { en: 'Frontend', fr: 'Frontend' },
      proficiency: { en: 'Used in projects', fr: 'Utilisé dans des projets' },
      skills: {
        en: ['React.js', 'Tailwind CSS', 'Bootstrap'],
        fr: ['React.js', 'Tailwind CSS', 'Bootstrap'],
      },
    },
  },
  {
    id: 'frontend-familiar',
    title: 'Frontend',
    proficiency: 'Familiar',
    skills: ['Vue.js', 'Next.js'],
    localized: {
      title: { en: 'Frontend', fr: 'Frontend' },
      proficiency: { en: 'Familiar', fr: 'Connaissances' },
      skills: { en: ['Vue.js', 'Next.js'], fr: ['Vue.js', 'Next.js'] },
    },
  },
  {
    id: 'backend-mobile',
    title: 'Backend & Mobile',
    proficiency: 'Used in projects',
    skills: ['Node.js', 'Express.js', 'Flutter', 'REST APIs', 'JWT & bcrypt'],
    localized: {
      title: { en: 'Backend & Mobile', fr: 'Backend et mobile' },
      proficiency: { en: 'Used in projects', fr: 'Utilisé dans des projets' },
      skills: {
        en: ['Node.js', 'Express.js', 'Flutter', 'REST APIs', 'JWT & bcrypt'],
        fr: ['Node.js', 'Express.js', 'Flutter', 'API REST', 'JWT et bcrypt'],
      },
    },
  },
  {
    id: 'data-ml',
    title: 'Data & Machine Learning',
    proficiency: 'Used in projects',
    skills: ['Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
    localized: {
      title: { en: 'Data & Machine Learning', fr: 'Données et apprentissage automatique' },
      proficiency: { en: 'Used in projects', fr: 'Utilisé dans des projets' },
      skills: {
        en: ['Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
        fr: ['Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
      },
    },
  },
  {
    id: 'databases-auth',
    title: 'Databases & Auth',
    proficiency: 'Used in projects',
    skills: ['PostgreSQL (Supabase)', 'MySQL', 'Firebase Authentication', 'Cloud Firestore'],
    localized: {
      title: { en: 'Databases & Auth', fr: 'Bases de données et authentification' },
      proficiency: { en: 'Used in projects', fr: 'Utilisé dans des projets' },
      skills: {
        en: ['PostgreSQL (Supabase)', 'MySQL', 'Firebase Authentication', 'Cloud Firestore'],
        fr: ['PostgreSQL (Supabase)', 'MySQL', 'Firebase Authentication', 'Cloud Firestore'],
      },
    },
  },
  {
    id: 'devtools-web3',
    title: 'Dev Tools, Web3 & Deployment',
    proficiency: 'Used in projects',
    skills: ['Git', 'GitHub', 'Docker', 'Vercel', 'Railway', 'Ethereum Sepolia', 'ethers.js', 'MetaMask'],
    localized: {
      title: { en: 'Dev Tools, Web3 & Deployment', fr: 'Outils de développement, Web3 et déploiement' },
      proficiency: { en: 'Used in projects', fr: 'Utilisé dans des projets' },
      skills: {
        en: ['Git', 'GitHub', 'Docker', 'Vercel', 'Railway', 'Ethereum Sepolia', 'ethers.js', 'MetaMask'],
        fr: ['Git', 'GitHub', 'Docker', 'Vercel', 'Railway', 'Ethereum Sepolia', 'ethers.js', 'MetaMask'],
      },
    },
  },
]

export const currentlyExploring = [
  'Cloud Architecture (AWS)',
  'Linux & DevOps Automation',
  'TypeScript Full-Stack Workflows',
]

export const currentlyExploringLocalized: LocalizedText[] = [
  {
    en: 'Cloud Architecture (AWS)',
    fr: 'Architecture Cloud (AWS)',
  },
  {
    en: 'Linux & DevOps Automation',
    fr: 'Linux et automatisation DevOps',
  },
  {
    en: 'TypeScript Full-Stack Workflows',
    fr: 'Flux de travail full-stack avec TypeScript',
  },
]
