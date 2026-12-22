export interface ExperienceItem {
  id: string
  company: string
  role: string
  location: string
  startDate: string
  endDate: string
  duration: string
  stack: string[]
  contributions: string[]
  needsConfirmation: boolean
}

export const experience: ExperienceItem[] = [
  {
    id: 'telnet-intern',
    company: 'TELNET',
    role: 'Software Development Intern',
    location: 'Buea, Cameroon',
    startDate: '6 August 2025',
    endDate: '6 October 2025',
    duration: '8 weeks',
    stack: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'Firebase Authentication'],
    contributions: ['[NEEDS CONFIRMATION] Specific contributions and responsibilities'],
    needsConfirmation: true,
  },
]
