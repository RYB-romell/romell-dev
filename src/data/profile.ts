export type ProfileContact = {
  email: string
  github: string
  linkedin: string
}

export type Education = {
  degree: string
  institution: string
  graduation: string
}

export type Profile = {
  brand: string
  name: string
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
  contact: ProfileContact
}

export const profile: Profile = {
  brand: 'Romell.dev',
  name: 'Romell Yenyi Boh',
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
    graduation: 'December 2026',
  },
  contact: {
    email: 'Romellyenyiboh@gmail.com',
    github: 'https://github.com/RYB-romell',
    linkedin: 'https://www.linkedin.com/in/romell-yenyi-boh-88761a3a5',
  },
}
