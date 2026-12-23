import type { LocalizedText } from '../i18n/translations'

export type ProfileContact = {
  email: string
  github: string
  linkedin: string
}

export type Education = {
  degree: string
  institution: string
  studyPeriod: string
  graduation: string
  localized: {
    degree: LocalizedText
    institution: LocalizedText
    studyPeriod: LocalizedText
  }
}

export type Certification = {
  name: string
  issuer: string
  localized: {
    name: LocalizedText
    issuer: LocalizedText
  }
}

export type CommunityMembership = {
  name: string
  status: string
  joined: string
  localized: {
    name: LocalizedText
    status: LocalizedText
  }
}

export type Profile = {
  brand: string
  name: string
  photoUrl: string
  tagline: string
  shortBio: string
  location: string
  availability: string
  language: string
  positioning: {
    primary: string
    secondary: string
    learning: string
  }
  education: Education
  certifications: Certification[]
  community: CommunityMembership[]
  nowAndNext: LocalizedText[]
  contact: ProfileContact
  localized: {
    tagline: LocalizedText
    shortBio: LocalizedText
    location: LocalizedText
    availability: LocalizedText
    positioning: {
      primary: LocalizedText
      secondary: LocalizedText
      learning: LocalizedText
    }
  }
}

export const profile: Profile = {
  brand: 'Romell.dev',
  name: 'Romell Yenyi Boh',
  photoUrl: '/images/romell.jpg',
  tagline: 'Full-stack developer exploring applied AI and intelligent systems.',
  shortBio:
    'I am a software engineering and full-stack development candidate based in Cameroon, with interests in applied AI and intelligent systems.',
  location: 'Buea, Cameroon',
  availability: 'Open to local & remote opportunities',
  language: 'English',
  positioning: {
    primary: 'Software Engineering / Full-Stack Development',
    secondary: 'Applied AI, data science, and intelligent systems',
    learning: 'Cloud & DevOps',
  },
  education: {
    degree: 'B.Tech in Computer Engineering',
    institution: 'College of Technology, University of Buea',
    studyPeriod: '2023 – 2026 · Graduated December 2026',
    graduation: 'December 2026',
    localized: {
      degree: {
        en: 'B.Tech in Computer Engineering',
        fr: 'B.Tech en génie informatique',
      },
      institution: {
        en: 'College of Technology, University of Buea',
        fr: 'College of Technology, University of Buea',
      },
      studyPeriod: {
        en: '2023 – 2026 · Graduated December 2026',
        fr: '2023 – 2026 · Diplômé en décembre 2026',
      },
    },
  },
  certifications: [
    {
      name: 'Data Science and Analytics',
      issuer: 'HP LIFE',
      localized: {
        name: {
          en: 'Data Science and Analytics',
          fr: 'Data Science and Analytics',
        },
        issuer: { en: 'HP LIFE', fr: 'HP LIFE' },
      },
    },
    {
      name: 'BSAFE',
      issuer: 'UNDSS (United Nations Department of Safety and Security)',
      localized: {
        name: { en: 'BSAFE', fr: 'BSAFE' },
        issuer: {
          en: 'UNDSS (United Nations Department of Safety and Security)',
          fr: 'UNDSS (Département de la sûreté et de la sécurité des Nations Unies)',
        },
      },
    },
    {
      name: 'Certificate of Participation — AWS Community Day',
      issuer: 'AWS Community',
      localized: {
        name: {
          en: 'Certificate of Participation — AWS Community Day',
          fr: 'Certificate of Participation — AWS Community Day',
        },
        issuer: { en: 'AWS Community', fr: 'AWS Community' },
      },
    },
  ],
  community: [
    {
      name: 'AWS Student Builder Member',
      status: 'Active Member',
      joined: 'mid-2026',
      localized: {
        name: {
          en: 'AWS Student Builder Member',
          fr: 'Membre AWS Student Builder',
        },
        status: {
          en: 'Active Member · Joined mid-2026',
          fr: 'Membre actif · Rejoint mi-2026',
        },
      },
    },
  ],
  nowAndNext: [
    {
      en: 'Learning Cloud and AWS Architecture.',
      fr: 'Apprentissage du Cloud et de l’architecture AWS.',
    },
    {
      en: 'Exploring applied AI and intelligent systems.',
      fr: 'Exploration de l’IA appliquée et des systèmes intelligents.',
    },
    {
      en: 'Open to Full-Stack and Applied AI opportunities in Cameroon and remotely.',
      fr: 'Ouvert aux opportunités en développement full-stack et en IA appliquée au Cameroun et à distance.',
    },
  ],
  contact: {
    email: 'Romellyenyiboh@gmail.com',
    github: 'https://github.com/RYB-romell',
    linkedin: 'https://www.linkedin.com/in/romell-yenyi-boh-88761a3a5',
  },
  localized: {
    tagline: {
      en: 'Full-stack developer exploring applied AI and intelligent systems.',
      fr: 'Développeur full-stack explorant l’IA appliquée et les systèmes intelligents.',
    },
    shortBio: {
      en: 'I am a software engineering and full-stack development candidate based in Cameroon, with interests in applied AI and intelligent systems.',
      fr: 'Je m’oriente vers le génie logiciel et le développement full-stack au Cameroun, avec un intérêt pour l’IA appliquée et les systèmes intelligents.',
    },
    location: { en: 'Buea, Cameroon', fr: 'Buea, Cameroun' },
    availability: {
      en: 'Open to local & remote opportunities',
      fr: 'Disponible localement et à distance',
    },
    positioning: {
      primary: {
        en: 'Software Engineering / Full-Stack Development',
        fr: 'Génie logiciel / Développement full-stack',
      },
      secondary: {
        en: 'Applied AI, data science, and intelligent systems',
        fr: 'IA appliquée, science des données et systèmes intelligents',
      },
      learning: {
        en: 'Cloud & DevOps',
        fr: 'Cloud et DevOps',
      },
    },
  },
}
