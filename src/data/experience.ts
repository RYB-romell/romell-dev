export interface ExperienceItem {
  id: string
  company: string
  role: string
  location: string
  startDate: string
  endDate: string
  duration: string
  period: string
  summary: string
  stack: string[]
  bullets: string[]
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
    period: '6 August – 6 October 2025',
    summary: 'Completed an 8-week software development internship building web and cross-platform mobile applications in a practical IT services environment.',
    stack: ['Flutter', 'Dart', 'React', 'Firebase Auth', 'Cloud Firestore', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    bullets: [
      'Built an independent cross-platform mobile application in Flutter & Dart with Firebase Authentication, Cloud Firestore real-time CRUD, and responsive Android/iOS navigation.',
      'Developed a full-stack React + Firebase social feed application featuring Google OAuth sign-in, real-time Firestore listeners, and follow/profile workflows.',
      'Implemented database-driven PHP (PDO) & MySQL web applications (Student Management System and CMS) with hashed authentication, session control, and admin CRUD dashboards.',
      'Integrated external REST APIs (OpenWeatherMap) and browser APIs in responsive frontend utilities.',
    ],
    needsConfirmation: false,
  },
]
