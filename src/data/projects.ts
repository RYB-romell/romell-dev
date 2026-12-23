import type { LocalizedText } from '../i18n/translations'

export type ProjectStatus =
  | 'Completed · Deployed'
  | 'Completed · ML Analysis'
  | 'Completed · Data Mining'
  | 'Completed · Internship'
  | 'Completed · Web App'
  | 'Completed · Web Project'
  | 'Mini-build'

export type ProjectTier = 'featured' | 'archive' | 'mini'

export interface Project {
  id: string
  slug: string
  title: string
  summary: string
  status: ProjectStatus
  featured: boolean
  tier: ProjectTier
  problem: string
  role: string
  approach: string
  stack: string[]
  repoUrl: string | undefined
  demoUrl?: string
  highlights: string[]
  needsConfirmation: boolean
  screenshotUrl?: string
  screenshotCaption?: LocalizedText
  architectureFlow: string[]
  challengesAndSolutions: {
    en: string[]
    fr: string[]
  }
  localized: {
    title: LocalizedText
    summary: LocalizedText
    status: LocalizedText
    problem: LocalizedText
    role: LocalizedText
    approach: LocalizedText
    highlights: Record<'en' | 'fr', string[]>
    stack: Record<'en' | 'fr', string[]>
  }
}

export const projects: Project[] = [
  {
    id: 'blockcred',
    slug: 'blockcred',
    title: 'BlockCred',
    summary: 'Blockchain academic certificate verification.',
    status: 'Completed · Deployed',
    featured: true,
    tier: 'featured',
    problem: 'Manual academic certificate verification is slow and vulnerable to PDF tampering and forgery.',
    role: 'Full-Stack & Smart Contract Developer (B.Tech Final Year Project).',
    approach: 'Generates SHA-256 fingerprints of uploaded certificate PDFs, anchors hashes and revocation state on Ethereum Sepolia via a Solidity smart contract (ethers.js + MetaMask), stores off-chain PDFs and metadata in Supabase PostgreSQL/Storage, authenticates Admin and Student roles with Firebase Auth, and offers an unauthenticated Public Verifier via Certificate ID or QR code with printable verification receipts.',
    stack: ['React', 'Node.js', 'Express', 'Solidity', 'ethers.js', 'Ethereum Sepolia', 'Supabase', 'Firebase Auth', 'MetaMask'],
    repoUrl: 'https://github.com/RYB-romell/blockcred-certificate-verification-system',
    demoUrl: 'https://blockcred-certificate-verification.vercel.app',
    screenshotUrl: '/images/projects/blockcred.png',
    screenshotCaption: {
      en: 'BlockCred certificate verification interface',
      fr: 'Interface de vérification de certificats BlockCred',
    },
    highlights: [
      'SHA-256 PDF hash anchoring & on-chain revocation',
      'Public QR & Certificate ID verifier with no login required',
      'Deployed frontend on Vercel and Express API on Railway',
    ],
    needsConfirmation: false,
    architectureFlow: ['React UI', 'Express REST API', 'Supabase PostgreSQL / Storage', 'Ethereum Sepolia'],
    challengesAndSolutions: {
      en: [
        'Certificate authenticity: anchor SHA-256 PDF fingerprints on Ethereum Sepolia.',
        'Public access to verification: provide a Certificate ID and QR-based verifier without requiring login.',
      ],
      fr: [
        'Authenticité des certificats : ancrer les empreintes SHA-256 des PDF sur Ethereum Sepolia.',
        'Accès public à la vérification : proposer une vérification par identifiant et QR code sans connexion.',
      ],
    },
    localized: {
      title: { en: 'BlockCred', fr: 'BlockCred' },
      summary: {
        en: 'Blockchain academic certificate verification.',
        fr: 'Vérification de certificats universitaires par blockchain.',
      },
      status: { en: 'Completed · Deployed', fr: 'Terminé · Déployé' },
      problem: {
        en: 'Manual academic certificate verification is slow and vulnerable to PDF tampering and forgery.',
        fr: 'La vérification manuelle des certificats universitaires est lente et exposée à la falsification ou à la modification de PDF.',
      },
      role: {
        en: 'Full-Stack & Smart Contract Developer (B.Tech Final Year Project).',
        fr: 'Développeur full-stack et de contrats intelligents (projet de fin d’études B.Tech).',
      },
      approach: {
        en: 'Generates SHA-256 fingerprints of uploaded certificate PDFs, anchors hashes and revocation state on Ethereum Sepolia via a Solidity smart contract (ethers.js + MetaMask), stores off-chain PDFs and metadata in Supabase PostgreSQL/Storage, authenticates Admin and Student roles with Firebase Auth, and offers an unauthenticated Public Verifier via Certificate ID or QR code with printable verification receipts.',
        fr: 'Génère des empreintes SHA-256 des certificats PDF téléversés, ancre les empreintes et l’état de révocation sur Ethereum Sepolia via un contrat Solidity (ethers.js et MetaMask), stocke les PDF et métadonnées hors chaîne dans Supabase PostgreSQL/Storage, authentifie les rôles administrateur et étudiant avec Firebase Auth et propose une vérification publique par identifiant ou QR code, avec reçu imprimable.',
      },
      highlights: {
        en: [
          'SHA-256 PDF hash anchoring & on-chain revocation',
          'Public QR & Certificate ID verifier with no login required',
          'Deployed frontend on Vercel and Express API on Railway',
        ],
        fr: [
          'Ancrage des empreintes SHA-256 des PDF et révocation sur la blockchain',
          'Vérification publique par QR code ou identifiant sans connexion',
          'Interface déployée sur Vercel et API Express sur Railway',
        ],
      },
      stack: {
        en: ['React', 'Node.js', 'Express', 'Solidity', 'ethers.js', 'Ethereum Sepolia', 'Supabase', 'Firebase Auth', 'MetaMask'],
        fr: ['React', 'Node.js', 'Express', 'Solidity', 'ethers.js', 'Ethereum Sepolia', 'Supabase', 'Firebase Auth', 'MetaMask'],
      },
    },
  },
  {
    id: 'ub-smart-campus-navigator',
    slug: 'smart-campus-navigator',
    title: 'UB Smart Campus Navigator',
    summary: 'A role-based campus timetable and venue navigation platform.',
    status: 'Completed · Deployed',
    featured: true,
    tier: 'featured',
    problem: 'University of Buea students and lecturers relied on static timetable documents, making venue availability checks and class cancellation updates difficult.',
    role: 'Full-Stack & Deployment Engineer.',
    approach: 'Built a three-tier web platform with role-based dashboards (Student, Lecturer, Admin) secured with bcrypt + JWT, a CSV data pipeline importing cleaned timetable records into Supabase PostgreSQL, day/time venue availability search, class cancellation workflows, and an embedded Google Map view. Containerized the Express API with Docker (Node 22 Alpine) and deployed to Railway + Vercel.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Supabase PostgreSQL', 'Docker', 'JWT', 'Railway', 'Vercel'],
    repoUrl: 'https://github.com/RYB-romell/Smart-campus-navigator',
    demoUrl: 'https://smart-campus-navigator-six.vercel.app',
    screenshotUrl: '/images/projects/smart-campus-navigator.png',
    screenshotCaption: {
      en: 'UB Smart Campus Navigator',
      fr: 'Navigateur du campus intelligent de l’UB',
    },
    highlights: [
      'Structured dataset of ~52 venues, 959 courses, and 1,679 schedules',
      'Role-based access for Students, Lecturers, and Admins',
      'Dockerized backend API on Railway connected to Vercel frontend',
    ],
    needsConfirmation: false,
    architectureFlow: ['React / Vite frontend', 'Express API', 'Supabase PostgreSQL', 'Railway + Vercel'],
    challengesAndSolutions: {
      en: [
        'Static timetable documents made venue availability difficult to check: add day/time venue search over imported schedule data.',
        'Different campus users need distinct workflows: provide Student, Lecturer, and Admin role-based dashboards.',
      ],
      fr: [
        'Les emplois du temps statiques compliquaient la vérification des salles : ajouter une recherche par jour et horaire sur les données importées.',
        'Les différents utilisateurs ont des besoins distincts : proposer des tableaux de bord par rôles étudiant, enseignant et administrateur.',
      ],
    },
    localized: {
      title: { en: 'UB Smart Campus Navigator', fr: 'Navigateur du campus intelligent de l’UB' },
      summary: {
        en: 'A role-based campus timetable and venue navigation platform.',
        fr: 'Une plateforme de consultation des emplois du temps et de repérage des salles par rôle.',
      },
      status: { en: 'Completed · Deployed', fr: 'Terminé · Déployé' },
      problem: {
        en: 'University of Buea students and lecturers relied on static timetable documents, making venue availability checks and class cancellation updates difficult.',
        fr: 'Les étudiants et enseignants de l’Université de Buea dépendaient de documents statiques, ce qui compliquait la vérification des salles disponibles et les mises à jour d’annulation de cours.',
      },
      role: { en: 'Full-Stack & Deployment Engineer.', fr: 'Ingénieur full-stack et déploiement.' },
      approach: {
        en: 'Built a three-tier web platform with role-based dashboards (Student, Lecturer, Admin) secured with bcrypt + JWT, a CSV data pipeline importing cleaned timetable records into Supabase PostgreSQL, day/time venue availability search, class cancellation workflows, and an embedded Google Map view. Containerized the Express API with Docker (Node 22 Alpine) and deployed to Railway + Vercel.',
        fr: 'Création d’une plateforme web à trois niveaux avec tableaux de bord par rôle (étudiant, enseignant, administrateur) protégés par bcrypt et JWT, import CSV des emplois du temps nettoyés dans Supabase PostgreSQL, recherche de salles par jour et horaire, gestion des annulations de cours et carte Google intégrée. API Express conteneurisée avec Docker (Node 22 Alpine) et déployée sur Railway, interface sur Vercel.',
      },
      highlights: {
        en: [
          'Structured dataset of ~52 venues, 959 courses, and 1,679 schedules',
          'Role-based access for Students, Lecturers, and Admins',
          'Dockerized backend API on Railway connected to Vercel frontend',
        ],
        fr: [
          'Données structurées : environ 52 salles, 959 cours et 1 679 créneaux',
          'Accès par rôle pour étudiants, enseignants et administrateurs',
          'API conteneurisée sur Railway reliée à une interface Vercel',
        ],
      },
      stack: {
        en: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Supabase PostgreSQL', 'Docker', 'JWT', 'Railway', 'Vercel'],
        fr: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Supabase PostgreSQL', 'Docker', 'JWT', 'Railway', 'Vercel'],
      },
    },
  },
  {
    id: 'cameroon-coast',
    slug: 'cameroon-coast-ais',
    title: 'Cameroon Coast Illegal Fishing & Fish-Abundance System',
    summary: 'AIS and ocean-data analysis for coastal monitoring and fish-abundance guidance.',
    status: 'Completed · ML Analysis',
    featured: true,
    tier: 'featured',
    problem: 'Coastal enforcement lacks automated monitoring for illegal industrial fishing, while artisanal fishers lack data-driven productivity guidance.',
    role: 'Data & ML Developer.',
    approach: 'Analyzed 1,911 AIS vessel movement records (speed, course change, distance from shore) and 1,000 satellite oceanographic grid observations (SST, chlorophyll-a, turbidity, radiation) along Cameroon’s coastline. Applied unsupervised Isolation Forest to flag anomalous near-shore fishing hotspots and a supervised Random Forest Classifier to predict Low/Medium/High fish-abundance zones with spatial visualizations and feature importance analysis.',
    stack: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
    // TODO: Add GitHub repo URL
    repoUrl: undefined,
    demoUrl: undefined,
    screenshotUrl: '/images/projects/cameroon-coast-ais.png',
    screenshotCaption: {
      en: 'Cameroon Coast AIS and ocean-data analysis',
      fr: 'Analyse AIS et océanographique de la côte camerounaise',
    },
    highlights: [
      'Unsupervised Isolation Forest anomaly detection on 1,911 AIS records',
      'Random Forest classification across 1,000 satellite ocean grid points',
      'Identified chlorophyll-a as top abundance driver + spatial hotspot maps',
    ],
    needsConfirmation: false,
    architectureFlow: ['AIS and satellite observations', 'Pandas / NumPy analysis', 'Isolation Forest + Random Forest', 'Spatial visualizations'],
    challengesAndSolutions: {
      en: [
        'Combine vessel movement and oceanographic observations: analyze AIS records alongside satellite grid observations.',
        'Examine coastal anomalies and abundance zones: apply Isolation Forest and Random Forest with spatial visualization.',
      ],
      fr: [
        'Combiner les mouvements des navires et les observations océanographiques : analyser les données AIS avec les observations satellitaires.',
        'Étudier les anomalies côtières et les zones d’abondance : utiliser Isolation Forest et Random Forest avec des visualisations spatiales.',
      ],
    },
    localized: {
      title: {
        en: 'Cameroon Coast Illegal Fishing & Fish-Abundance System',
        fr: 'Système d’analyse de la pêche illégale et de l’abondance des poissons au Cameroun',
      },
      summary: {
        en: 'AIS and ocean-data analysis for coastal monitoring and fish-abundance guidance.',
        fr: 'Analyse de données AIS et océaniques pour le suivi côtier et l’étude de l’abondance des poissons.',
      },
      status: { en: 'Completed · ML Analysis', fr: 'Terminé · Analyse ML' },
      problem: {
        en: 'Coastal enforcement lacks automated monitoring for illegal industrial fishing, while artisanal fishers lack data-driven productivity guidance.',
        fr: 'La surveillance côtière manque d’outils automatisés pour repérer la pêche industrielle illégale, tandis que les pêcheurs artisanaux disposent de peu d’indications fondées sur les données.',
      },
      role: { en: 'Data & ML Developer.', fr: 'Développeur données et apprentissage automatique.' },
      approach: {
        en: 'Analyzed 1,911 AIS vessel movement records (speed, course change, distance from shore) and 1,000 satellite oceanographic grid observations (SST, chlorophyll-a, turbidity, radiation) along Cameroon’s coastline. Applied unsupervised Isolation Forest to flag anomalous near-shore fishing hotspots and a supervised Random Forest Classifier to predict Low/Medium/High fish-abundance zones with spatial visualizations and feature importance analysis.',
        fr: 'Analyse de 1 911 enregistrements AIS de mouvements de navires (vitesse, changement de cap, distance à la côte) et de 1 000 observations satellitaires océanographiques (température de surface, chlorophylle-a, turbidité, rayonnement) le long des côtes camerounaises. Utilisation d’Isolation Forest non supervisé pour repérer des zones côtières atypiques et d’un classificateur Random Forest supervisé pour estimer des zones de faible, moyenne ou forte abondance, avec visualisations spatiales et importance des variables.',
      },
      highlights: {
        en: [
          'Unsupervised Isolation Forest anomaly detection on 1,911 AIS records',
          'Random Forest classification across 1,000 satellite ocean grid points',
          'Identified chlorophyll-a as top abundance driver + spatial hotspot maps',
        ],
        fr: [
          'Détection d’anomalies par Isolation Forest sur 1 911 enregistrements AIS',
          'Classification Random Forest sur 1 000 points de grille océanique satellitaire',
          'Chlorophylle-a identifiée comme variable importante, avec cartes spatiales des zones',
        ],
      },
      stack: {
        en: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
        fr: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
      },
    },
  },
  {
    id: 'malnutrition-risk',
    slug: 'malnutrition-risk-prediction',
    title: 'Cameroon Malnutrition Risk Analysis & Prediction',
    summary: 'DHS data mining, classification, segmentation, and association-rule analysis.',
    status: 'Completed · Data Mining',
    featured: false,
    tier: 'archive',
    problem: 'Identifying and predicting the risk of malnutrition in cameroon usind data provided by the DHS unit.',
    role: 'Individual or team role.',
    approach: 'Parsed raw IPUMS DHS fixed-width `.dat.gz` + DDI/XML metadata (56,663 raw -> 14,677 filtered records). Compared Decision Tree, Logistic Regression, and Random Forest (best F1: 0.563, accuracy: 0.562 on stratified 75/25 split without target leakage), plus 3-cluster K-Means segmentation and pandas association rule mining.',
    stack: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
    // TODO: Add GitHub repo URL
    repoUrl: undefined,
    demoUrl: undefined,
    screenshotUrl: '/images/projects/malnutrition-risk-prediction.png',
    screenshotCaption: {
      en: 'Cameroon malnutrition risk analysis',
      fr: 'Analyse du risque de malnutrition au Cameroun',
    },
    highlights: [
      '56,663 raw records filtered to 14,677 records',
      'Random Forest achieved F1: 0.563 and accuracy: 0.562',
      'Applied 3-cluster K-Means segmentation and association-rule mining',
    ],
    needsConfirmation: false,
    architectureFlow: ['IPUMS DHS fixed-width data + metadata', 'Parsing and filtering', 'Classification + clustering', 'Analysis and visualizations'],
    challengesAndSolutions: { en: [], fr: [] },
    localized: {
      title: {
        en: 'Cameroon Malnutrition Risk Analysis & Prediction',
        fr: 'Analyse et prédiction du risque de malnutrition au Cameroun',
      },
      summary: {
        en: 'DHS data mining, classification, segmentation, and association-rule analysis.',
        fr: 'Fouille de données DHS, classification, segmentation et analyse de règles d’association.',
      },
      status: { en: 'Completed · Data Mining', fr: 'Terminé · Fouille de données' },
      problem: {
        en: '[NEEDS CONFIRMATION] Detailed project problem statement.',
        fr: '[À CONFIRMER] Énoncé détaillé du problème du projet.',
      },
      role: {
        en: '[NEEDS CONFIRMATION] Individual or team role.',
        fr: '[À CONFIRMER] Rôle individuel ou au sein de l’équipe.',
      },
      approach: {
        en: 'Parsed raw IPUMS DHS fixed-width `.dat.gz` + DDI/XML metadata (56,663 raw -> 14,677 filtered records). Compared Decision Tree, Logistic Regression, and Random Forest (best F1: 0.563, accuracy: 0.562 on stratified 75/25 split without target leakage), plus 3-cluster K-Means segmentation and pandas association rule mining.',
        fr: 'Analyse de fichiers IPUMS DHS à largeur fixe `.dat.gz` et de métadonnées DDI/XML (56 663 enregistrements bruts, 14 677 après filtrage). Comparaison d’arbres de décision, régression logistique et Random Forest (meilleur F1 : 0,563 ; exactitude : 0,562 sur une séparation stratifiée 75/25 sans fuite de la cible), avec segmentation K-Means en 3 groupes et recherche de règles d’association avec pandas.',
      },
      highlights: {
        en: [
          '56,663 raw records filtered to 14,677 records',
          'Random Forest achieved F1: 0.563 and accuracy: 0.562',
          'Applied 3-cluster K-Means segmentation and association-rule mining',
        ],
        fr: [
          '56 663 enregistrements bruts filtrés à 14 677',
          'Random Forest : F1 de 0,563 et exactitude de 0,562',
          'Segmentation K-Means en 3 groupes et fouille de règles d’association',
        ],
      },
      stack: {
        en: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
        fr: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
      },
    },
  },
  {
    id: 'telnet-service-companion',
    slug: 'telnet-mobile-app',
    title: 'TELNET Service Companion App',
    summary: 'Cross-platform mobile app for TELNET service discovery and engagement.',
    status: 'Completed · Internship',
    featured: false,
    tier: 'archive',
    problem: '[NEEDS CONFIRMATION] Detailed project problem statement.',
    role: 'Independent final project during the TELNET internship.',
    approach: 'Built a cross-platform mobile app supporting service discovery (hardware, web/app, internships, networking/CCTV), Firebase Auth login/signup, bottom navigation, and real-time Cloud Firestore CRUD.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
    // TODO: Add GitHub repo URL
    repoUrl: undefined,
    demoUrl: undefined,
    screenshotUrl: '/images/projects/telnet-mobile-app.png',
    screenshotCaption: {
      en: 'TELNET Service Companion App',
      fr: 'Application compagnon des services TELNET',
    },
    highlights: [
      'Firebase Auth login/signup',
      'Real-time Cloud Firestore CRUD',
      'Service discovery across hardware, web/app, internships, and networking/CCTV',
    ],
    needsConfirmation: false,
    architectureFlow: ['Flutter application', 'Firebase Authentication', 'Cloud Firestore'],
    challengesAndSolutions: { en: [], fr: [] },
    localized: {
      title: { en: 'TELNET Service Companion App', fr: 'Application compagnon des services TELNET' },
      summary: {
        en: 'Cross-platform mobile app for TELNET service discovery and engagement.',
        fr: 'Application mobile multiplateforme pour découvrir les services de TELNET.',
      },
      status: { en: 'Completed · Internship', fr: 'Terminé · Stage' },
      problem: {
        en: 'Building a mobile app for TELNET service discovery and engagement.',
        fr: '[À CONFIRMER] Énoncé détaillé du problème du projet.',
      },
      role: {
        en: 'Independent final project during the TELNET internship.',
        fr: 'Projet final réalisé de manière indépendante pendant le stage chez TELNET.',
      },
      approach: {
        en: 'Built a cross-platform mobile app supporting service discovery (hardware, web/app, internships, networking/CCTV), Firebase Auth login/signup, bottom navigation, and real-time Cloud Firestore CRUD.',
        fr: 'Réalisation d’une application mobile multiplateforme pour découvrir des services (matériel, web/app, stages, réseau/CCTV), avec connexion et inscription Firebase Auth, navigation inférieure et opérations CRUD en temps réel via Cloud Firestore.',
      },
      highlights: {
        en: ['Firebase Auth login/signup', 'Real-time Cloud Firestore CRUD', 'Service discovery across listed service areas'],
        fr: ['Connexion et inscription Firebase Auth', 'Opérations CRUD Cloud Firestore en temps réel', 'Découverte des catégories de services indiquées'],
      },
      stack: {
        en: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
        fr: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
      },
    },
  },
  {
    id: 'twitter-style-social-app',
    slug: 'social-media-clone',
    title: 'Twitter-Style Social Media App',
    summary: 'A real-time social feed with authentication and profile workflows.',
    status: 'Completed · Internship',
    featured: false,
    tier: 'archive',
    problem: 'Learning to build a full-stack social media application.',
    role: 'Internship project developer.',
    approach: 'Built a responsive full-stack social web app with Google OAuth via Firebase Auth, real-time Firestore feed updates, post CRUD, follow/unfollow logic, and user profile pages.',
    stack: ['React', 'CSS', 'Firebase Auth', 'Cloud Firestore'],
    // TODO: Add GitHub repo URL
    repoUrl: undefined,
    demoUrl: undefined,
    screenshotUrl: '/images/projects/social-media-clone.png',
    screenshotCaption: {
      en: 'Social media app interface',
      fr: 'Interface de l’application de réseau social',
    },
    highlights: [
      'Google OAuth via Firebase Auth',
      'Real-time Firestore feed updates',
      'Post CRUD and follow/unfollow workflows',
    ],
    needsConfirmation: false,
    architectureFlow: ['React interface', 'Firebase Authentication / Google OAuth', 'Cloud Firestore'],
    challengesAndSolutions: { en: [], fr: [] },
    localized: {
      title: { en: 'Twitter-Style Social Media App', fr: 'Application de réseau social de type Twitter' },
      summary: {
        en: 'A real-time social feed with authentication and profile workflows.',
        fr: 'Fil social en temps réel avec authentification et gestion des profils.',
      },
      status: { en: 'Completed · Internship', fr: 'Terminé · Stage' },
      problem: {
        en: '[NEEDS CONFIRMATION] Detailed project problem statement.',
        fr: '[À CONFIRMER] Énoncé détaillé du problème du projet.',
      },
      role: { en: 'Internship project developer.', fr: 'Développeur du projet réalisé pendant le stage.' },
      approach: {
        en: 'Built a responsive full-stack social web app with Google OAuth via Firebase Auth, real-time Firestore feed updates, post CRUD, follow/unfollow logic, and user profile pages.',
        fr: 'Réalisation d’une application sociale web responsive avec authentification Google via Firebase Auth, fil Firestore en temps réel, gestion CRUD des publications, suivi/désabonnement et pages de profil.',
      },
      highlights: {
        en: ['Google OAuth via Firebase Auth', 'Real-time Firestore feed updates', 'Post CRUD and follow/unfollow workflows'],
        fr: ['OAuth Google via Firebase Auth', 'Mises à jour du fil Firestore en temps réel', 'Gestion CRUD des publications et du suivi'],
      },
      stack: {
        en: ['React', 'CSS', 'Firebase Auth', 'Cloud Firestore'],
        fr: ['React', 'CSS', 'Firebase Auth', 'Cloud Firestore'],
      },
    },
  },
  {
    id: 'student-management-system',
    slug: 'student-management-system',
    title: 'Student Management System',
    summary: 'Admin tools for student records, grades, and attendance.',
    status: 'Completed · Internship',
    featured: false,
    tier: 'archive',
    problem: 'learning how ro build a full webapp that can manage the students records and data for an institution or school.',
    role: 'Internship project developer.',
    approach: 'Built a session-authenticated admin dashboard for managing student records, grades, and attendance with password hashing, PDO prepared queries, and TinyMCE content publishing.',
    stack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML', 'CSS'],
    repoUrl: 'https://github.com/Romell-hub/Student-Management-system',
    demoUrl: undefined,
    screenshotUrl: '/images/projects/student-management-cms.png',
    screenshotCaption: {
      en: 'Student management administration interface',
      fr: 'Interface d’administration de la gestion des étudiants',
    },
    highlights: [
      'Session-authenticated administration',
      'PDO prepared queries and password hashing',
      'Student, grade, attendance, and CMS management',
    ],
    needsConfirmation: false,
    architectureFlow: ['PHP application', 'PDO prepared queries', 'MySQL', 'Admin dashboard + TinyMCE'],
    challengesAndSolutions: { en: [], fr: [] },
    localized: {
      title: { en: 'Student Management System', fr: 'Système de gestion des étudiants' },
      summary: {
        en: 'Admin tools for student records, grades, and attendance.',
        fr: 'Outils d’administration des dossiers étudiants, des notes et des présences.',
      },
      status: { en: 'Completed · Internship', fr: 'Terminé · Stage' },
      problem: {
        en: '[NEEDS CONFIRMATION] Detailed project problem statement.',
        fr: '[À CONFIRMER] Énoncé détaillé du problème du projet.',
      },
      role: { en: 'Internship project developer.', fr: 'Développeur du projet réalisé pendant le stage.' },
      approach: {
        en: 'Built a session-authenticated admin dashboard for managing student records, grades, and attendance with password hashing, PDO prepared queries, and TinyMCE content publishing.',
        fr: 'Réalisation d’un tableau de bord administrateur avec authentification par session pour gérer les dossiers étudiants, les notes et les présences, avec mots de passe hachés, requêtes préparées PDO et publication via TinyMCE.',
      },
      highlights: {
        en: ['Session-authenticated administration', 'PDO prepared queries and password hashing', 'Student, grade, attendance, and CMS management'],
        fr: ['Administration sécurisée par session', 'Requêtes préparées PDO et mots de passe hachés', 'Gestion des étudiants, notes, présences et contenus'],
      },
      stack: {
        en: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML', 'CSS'],
        fr: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML', 'CSS'],
      },
    },
  },
  {
    id: 'user-management-system',
    slug: 'user-management-system',
    title: 'User Management System',
    summary: 'Admin system allowing administrators to create, delete, and manage existing user accounts.',
    status: 'Completed · Web App',
    featured: false,
    tier: 'archive',
    problem: 'A small project to learn and implement user management features.',
    role: 'CRUD developer.',
    approach: 'Admin system allowing administrators to create, delete, and manage existing user accounts.',
    stack: ['PHP', 'MySQL', 'XAMPP', 'HTML', 'CSS'],
    repoUrl: 'https://github.com/Romell-hub/User-management-system',
    demoUrl: undefined,
    highlights: [
      'Administrators can create, delete, and manage existing user accounts.',
    ],
    needsConfirmation: true,
    architectureFlow: [],
    challengesAndSolutions: { en: [], fr: [] },
    localized: {
      title: {
        en: 'User Management System',
        fr: 'Système de gestion des utilisateurs',
      },
      summary: {
        en: 'Admin system allowing administrators to create, delete, and manage existing user accounts.',
        fr: 'Système d’administration permettant de créer, supprimer et gérer les comptes utilisateurs existants.',
      },
      status: { en: 'Completed · Web App', fr: 'Terminé · App Web' },
      problem: {
        en: 'Learning to build a full-stack user management application.',
        fr: '[À CONFIRMER] Énoncé détaillé du problème du projet.',
      },
      role: { en: '[NEEDS CONFIRMATION]', fr: '[À CONFIRMER]' },
      approach: {
        en: 'Admin system allowing administrators to create, delete, and manage existing user accounts.',
        fr: 'Système d’administration permettant de créer, supprimer et gérer les comptes utilisateurs existants.',
      },
      highlights: {
        en: ['Administrators can create, delete, and manage existing user accounts.'],
        fr: ['Les administrateurs peuvent créer, supprimer et gérer les comptes utilisateurs existants.'],
      },
      stack: {
        en: ['PHP', 'MySQL', 'XAMPP', 'HTML', 'CSS'],
        fr: ['PHP', 'MySQL', 'XAMPP', 'HTML', 'CSS'],
      },
    },
  },
  {
    id: 'weather-dashboard-app',
    slug: 'weather-dashboard-app',
    title: 'Weather Dashboard App',
    summary: 'Weather dashboard project.',
    status: 'Mini-build',
    featured: false,
    tier: 'mini',
    problem: 'Building a weather dashboard app to know the weather conditions of a specific location.',
    role: 'web developer.',
    approach: 'Allow users to search for a location and get the weather conditions of that location using the OpenWeatherMap API.',
    stack: ['HTML', 'CSS', 'JavaScript', 'OpenWeatherMap API'],
    repoUrl: 'https://github.com/Romell-hub/Weather-app',
    demoUrl: undefined,
    highlights: [],
    needsConfirmation: true,
    architectureFlow: [],
    challengesAndSolutions: { en: [], fr: [] },
    localized: {
      title: { en: 'Weather Dashboard App', fr: 'Tableau de bord météo' },
      summary: { en: 'Weather dashboard project.', fr: 'Projet de tableau de bord météo.' },
      status: { en: 'Mini-build', fr: 'Mini-projet' },
      problem: { en: ' Project scope and working features.', fr: 'Périmètre du projet et fonctionnalités opérationnelles.' },
      role: { en: 'Web developer', fr: 'Développeur web' },
      approach: { en: 'Allow users to search for a location and get the weather conditions of that location using the OpenWeatherMap API.', fr: 'Permettre aux utilisateurs de rechercher un emplacement et d’obtenir les conditions météorologiques de cet emplacement en utilisant l’API OpenWeatherMap.' },
      highlights: { en: [], fr: [] },
      stack: {
        en: ['HTML', 'CSS', 'JavaScript', 'OpenWeatherMap API'],
        fr: ['HTML', 'CSS', 'JavaScript', 'API OpenWeatherMap'],
      },
    },
  },
  {
    id: 'clock-system',
    slug: 'clock-system',
    title: 'Clock & Timer System',
    summary: 'Clock and timer system.',
    status: 'Mini-build',
    featured: false,
    tier: 'mini',
    problem: ' Project scope and working features.',
    role: 'Web developer',
    approach: 'Allow users to set timers and get notifications when the time is up.',
    stack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'Geolocation API'],
    repoUrl: 'https://github.com/Romell-hub/Clock-system',
    demoUrl: undefined,
    highlights: [],
    needsConfirmation: true,
    architectureFlow: [],
    challengesAndSolutions: { en: [], fr: [] },
    localized: {
      title: { en: 'Clock & Timer System', fr: 'Horloge et minuteur temps réel' },
      summary: { en: 'Clock and timer system.', fr: 'Système d’horloge et de minuteur.' },
      status: { en: 'Mini-build', fr: 'Mini-projet' },
      problem: { en: '[NEEDS CONFIRMATION] Project scope and working features.', fr: '[À CONFIRMER] Périmètre du projet et fonctionnalités opérationnelles.' },
      role: { en: '[NEEDS CONFIRMATION]', fr: '[À CONFIRMER]' },
      approach: { en: '[NEEDS CONFIRMATION]', fr: '[À CONFIRMER]' },
      highlights: { en: [], fr: [] },
      stack: {
        en: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'Geolocation API'],
        fr: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'API de géolocalisation'],
      },
    },
  },
  {
    id: 'web-based-calculator',
    slug: 'web-based-calculator',
    title: 'Web-Based Calculator',
    summary: 'Web-based calculator.',
    status: 'Mini-build',
    featured: false,
    tier: 'mini',
    problem: 'Project scope and working features.',
    role: 'Web developer',
    approach: 'Allow users to perform calculations and display results.',
    stack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    repoUrl: 'https://github.com/Romell-hub/Web-based-calalculator-',
    demoUrl: undefined,
    highlights: [],
    needsConfirmation: true,
    architectureFlow: [],
    challengesAndSolutions: { en: [], fr: [] },
    localized: {
      title: { en: 'Web-Based Calculator', fr: 'Calculatrice web' },
      summary: { en: 'Web-based calculator.', fr: 'Calculatrice web.' },
      status: { en: 'Mini-build', fr: 'Mini-projet' },
      problem: {
        en: '[NEEDS CONFIRMATION] Project scope and working features.',
        fr: '[À CONFIRMER] Périmètre du projet et fonctionnalités opérationnelles.',
      },
      role: { en: '[NEEDS CONFIRMATION]', fr: '[À CONFIRMER]' },
      approach: { en: '[NEEDS CONFIRMATION]', fr: '[À CONFIRMER]' },
      highlights: { en: [], fr: [] },
      stack: {
        en: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
        fr: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      },
    },
  },
  {
    id: 'delice-restaurant',
    slug: 'delice-restaurant',
    title: 'Délice Restaurant',
    summary: 'Restaurant web project built as an early frontend/web practice project.',
    status: 'Completed · Web Project',
    featured: false,
    tier: 'mini',
    problem: 'Detailed project problem statement.',
    role: 'Web developer',
    approach: 'Restaurant web project built as an early frontend/web practice project.',
    stack: ['PHP', 'MySQL', 'XAMPP', 'HTML', 'CSS'],
    repoUrl: 'https://github.com/Romell-hub/Delice-restuarant',
    demoUrl: undefined,
    highlights: [],
    needsConfirmation: true,
    architectureFlow: [],
    challengesAndSolutions: { en: [], fr: [] },
    localized: {
      title: { en: 'Délice Restaurant', fr: 'Délice Restaurant' },
      summary: {
        en: 'Restaurant web project built as an early frontend/web practice project.',
        fr: 'Projet web de restaurant réalisé dans le cadre d’une première pratique du frontend et du développement web.',
      },
      status: { en: 'Completed · Web Project', fr: 'Terminé · Projet Web' },
      problem: {
        en: 'Detailed project problem statement.',
        fr: 'Énoncé détaillé du problème du projet.',
      },
      role: { en: 'Web developer', fr: 'Développeur web' },
      approach: {
        en: 'Restaurant web project built as an early frontend/web practice project.',
        fr: 'Projet web de restaurant réalisé dans le cadre d’une première pratique du frontend et du développement web.',
      },
      highlights: { en: [], fr: [] },
      stack: {
        en: ['PHP', 'MySQL', 'XAMPP', 'HTML', 'CSS'],
        fr: ['PHP', 'MySQL', 'XAMPP', 'HTML', 'CSS'],
      },
    },
  },
]
