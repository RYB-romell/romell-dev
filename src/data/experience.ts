import type { LocalizedText } from '../i18n/translations'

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
  localized: {
    role: LocalizedText
    location: LocalizedText
    period: LocalizedText
    summary: LocalizedText
    bullets: Record<'en' | 'fr', string[]>
    stack: Record<'en' | 'fr', string[]>
  }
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
    localized: {
      role: {
        en: 'Software Development Intern',
        fr: 'Stagiaire en développement logiciel',
      },
      location: { en: 'Buea, Cameroon', fr: 'Buea, Cameroun' },
      period: {
        en: '6 August – 6 October 2025',
        fr: '6 août – 6 octobre 2025',
      },
      summary: {
        en: 'Completed an 8-week software development internship building web and cross-platform mobile applications in a practical IT services environment.',
        fr: 'Stage de huit semaines en développement logiciel, consacré à la création d’applications web et mobiles multiplateformes dans un environnement de services informatiques.',
      },
      bullets: {
        en: [
          'Built an independent cross-platform mobile application in Flutter & Dart with Firebase Authentication, Cloud Firestore real-time CRUD, and responsive Android/iOS navigation.',
          'Developed a full-stack React + Firebase social feed application featuring Google OAuth sign-in, real-time Firestore listeners, and follow/profile workflows.',
          'Implemented database-driven PHP (PDO) & MySQL web applications (Student Management System and CMS) with hashed authentication, session control, and admin CRUD dashboards.',
          'Integrated external REST APIs (OpenWeatherMap) and browser APIs in responsive frontend utilities.',
        ],
        fr: [
          'Création indépendante d’une application mobile multiplateforme en Flutter et Dart avec Firebase Authentication, opérations CRUD Cloud Firestore en temps réel et navigation adaptative Android/iOS.',
          'Développement d’un fil social full-stack avec React et Firebase, connexion Google OAuth, écouteurs Firestore en temps réel et gestion des abonnements et profils.',
          'Réalisation d’applications web PHP (PDO) et MySQL (gestion des étudiants et CMS) avec authentification par hachage, gestion des sessions et tableaux de bord CRUD.',
          'Intégration d’API REST externes (OpenWeatherMap) et d’API du navigateur dans des utilitaires frontend adaptatifs.',
        ],
      },
      stack: {
        en: ['Flutter', 'Dart', 'React', 'Firebase Auth', 'Cloud Firestore', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
        fr: ['Flutter', 'Dart', 'React', 'Firebase Auth', 'Cloud Firestore', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
      },
    },
  },
]
