export type SkillProficiency =
  | 'Used in projects'
  | 'Familiar'
  | 'Currently learning'

export interface SkillCategory {
  id: string
  title: string
  proficiency: SkillProficiency
  skills: string[]
  needsVerification: boolean
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'full-stack',
    title: 'Software Engineering / Full-Stack Development',
    proficiency: 'Used in projects',
    skills: [],
    needsVerification: true,
  },
  {
    id: 'applied-ai',
    title: 'Applied AI & Data Science',
    proficiency: 'Familiar',
    skills: [],
    needsVerification: true,
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    proficiency: 'Currently learning',
    skills: [],
    needsVerification: true,
  },
]
