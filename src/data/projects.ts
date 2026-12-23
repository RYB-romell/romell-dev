export type ProjectStatus =
  | 'Completed · Deployed'
  | 'Completed · ML Analysis'
  | 'Completed · Data Mining'
  | 'Completed · Internship'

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
    summary: 'Blockchain academic certificate verification.',
    status: 'Completed · Deployed',
    featured: true,
    problem: 'Manual academic certificate verification is slow and vulnerable to PDF tampering and forgery.',
    role: 'Full-Stack & Smart Contract Developer (B.Tech Final Year Project).',
    approach: 'Generates SHA-256 fingerprints of uploaded certificate PDFs, anchors hashes and revocation state on Ethereum Sepolia via a Solidity smart contract (ethers.js + MetaMask), stores off-chain PDFs and metadata in Supabase PostgreSQL/Storage, authenticates Admin and Student roles with Firebase Auth, and offers an unauthenticated Public Verifier via Certificate ID or QR code with printable verification receipts.',
    stack: ['React', 'Node.js', 'Express', 'Solidity', 'ethers.js', 'Ethereum Sepolia', 'Supabase', 'Firebase Auth', 'MetaMask'],
    // TODO: Add GitHub repo URL
    repoUrl: undefined,
    demoUrl: 'https://blockcred-certificate-verification.vercel.app',
    highlights: [
      'SHA-256 PDF hash anchoring & on-chain revocation',
      'Public QR & Certificate ID verifier with no login required',
      'Deployed frontend on Vercel and Express API on Railway',
    ],
    needsConfirmation: false,
  },
  {
    id: 'ub-smart-campus-navigator',
    title: 'UB Smart Campus Navigator',
    summary: 'A role-based campus timetable and venue navigation platform.',
    status: 'Completed · Deployed',
    featured: true,
    problem: 'University of Buea students and lecturers relied on static timetable documents, making venue availability checks and class cancellation updates difficult.',
    role: 'Full-Stack & Deployment Engineer.',
    approach: 'Built a three-tier web platform with role-based dashboards (Student, Lecturer, Admin) secured with bcrypt + JWT, a CSV data pipeline importing cleaned timetable records into Supabase PostgreSQL, day/time venue availability search, class cancellation workflows, and an embedded Google Map view. Containerized the Express API with Docker (Node 22 Alpine) and deployed to Railway + Vercel.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Supabase PostgreSQL', 'Docker', 'JWT', 'Railway', 'Vercel'],
    // TODO: Add GitHub repo URL
    repoUrl: undefined,
    demoUrl: 'https://smart-campus-navigator-six.vercel.app',
    highlights: [
      'Structured dataset of ~52 venues, 959 courses, and 1,679 schedules',
      'Role-based access for Students, Lecturers, and Admins',
      'Dockerized backend API on Railway connected to Vercel frontend',
    ],
    needsConfirmation: false,
  },
  {
    id: 'cameroon-coast',
    title: 'Cameroon Coast Illegal Fishing & Fish-Abundance System',
    summary: 'AIS and ocean-data analysis for coastal monitoring and fish-abundance guidance.',
    status: 'Completed · ML Analysis',
    featured: true,
    problem: 'Coastal enforcement lacks automated monitoring for illegal industrial fishing, while artisanal fishers lack data-driven productivity guidance.',
    role: 'Data & ML Developer.',
    approach: 'Analyzed 1,911 AIS vessel movement records (speed, course change, distance from shore) and 1,000 satellite oceanographic grid observations (SST, chlorophyll-a, turbidity, radiation) along Cameroon’s coastline. Applied unsupervised Isolation Forest to flag anomalous near-shore fishing hotspots and a supervised Random Forest Classifier to predict Low/Medium/High fish-abundance zones with spatial visualizations and feature importance analysis.',
    stack: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
    // TODO: Add GitHub repo URL
    repoUrl: undefined,
    demoUrl: undefined,
    highlights: [
      'Unsupervised Isolation Forest anomaly detection on 1,911 AIS records',
      'Random Forest classification across 1,000 satellite ocean grid points',
      'Identified chlorophyll-a as top abundance driver + spatial hotspot maps',
    ],
    needsConfirmation: false,
  },
  {
    id: 'malnutrition-risk',
    title: 'Cameroon Malnutrition Risk Analysis & Prediction',
    summary: 'DHS data mining, classification, segmentation, and association-rule analysis.',
    status: 'Completed · Data Mining',
    featured: false,
    problem: '[NEEDS CONFIRMATION] Detailed project problem statement.',
    role: '[NEEDS CONFIRMATION] Individual or team role.',
    approach: 'Parsed raw IPUMS DHS fixed-width `.dat.gz` + DDI/XML metadata (56,663 raw -> 14,677 filtered records). Compared Decision Tree, Logistic Regression, and Random Forest (best F1: 0.563, accuracy: 0.562 on stratified 75/25 split without target leakage), plus 3-cluster K-Means segmentation and pandas association rule mining.',
    stack: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
    // TODO: Add GitHub repo URL
    repoUrl: undefined,
    demoUrl: undefined,
    highlights: [
      '56,663 raw records filtered to 14,677 records',
      'Random Forest achieved F1: 0.563 and accuracy: 0.562',
      'Applied 3-cluster K-Means segmentation and association-rule mining',
    ],
    needsConfirmation: false,
  },
  {
    id: 'telnet-service-companion',
    title: 'TELNET Service Companion App',
    summary: 'Cross-platform mobile app for TELNET service discovery and engagement.',
    status: 'Completed · Internship',
    featured: false,
    problem: '[NEEDS CONFIRMATION] Detailed project problem statement.',
    role: 'Independent final project during the TELNET internship.',
    approach: 'Built a cross-platform mobile app supporting service discovery (hardware, web/app, internships, networking/CCTV), Firebase Auth login/signup, bottom navigation, and real-time Cloud Firestore CRUD.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
    // TODO: Add GitHub repo URL
    repoUrl: undefined,
    demoUrl: undefined,
    highlights: [
      'Firebase Auth login/signup',
      'Real-time Cloud Firestore CRUD',
      'Service discovery across hardware, web/app, internships, and networking/CCTV',
    ],
    needsConfirmation: false,
  },
  {
    id: 'twitter-style-social-app',
    title: 'Twitter-Style Social Media App',
    summary: 'A real-time social feed with authentication and profile workflows.',
    status: 'Completed · Internship',
    featured: false,
    problem: '[NEEDS CONFIRMATION] Detailed project problem statement.',
    role: 'Internship project developer.',
    approach: 'Built a responsive full-stack social web app with Google OAuth via Firebase Auth, real-time Firestore feed updates, post CRUD, follow/unfollow logic, and user profile pages.',
    stack: ['React', 'CSS', 'Firebase Auth', 'Cloud Firestore'],
    // TODO: Add GitHub repo URL
    repoUrl: undefined,
    demoUrl: undefined,
    highlights: [
      'Google OAuth via Firebase Auth',
      'Real-time Firestore feed updates',
      'Post CRUD and follow/unfollow workflows',
    ],
    needsConfirmation: false,
  },
  {
    id: 'student-management-cms',
    title: 'Student Management System & CMS',
    summary: 'Admin tools for student records, grades, attendance, and publishing.',
    status: 'Completed · Internship',
    featured: false,
    problem: '[NEEDS CONFIRMATION] Detailed project problem statement.',
    role: 'Internship project developer.',
    approach: 'Built a session-authenticated admin dashboard for managing student records, grades, and attendance with password hashing, PDO prepared queries, and TinyMCE content publishing.',
    stack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML', 'CSS'],
    // TODO: Add GitHub repo URL
    repoUrl: undefined,
    demoUrl: undefined,
    highlights: [
      'Session-authenticated administration',
      'PDO prepared queries and password hashing',
      'Student, grade, attendance, and CMS management',
    ],
    needsConfirmation: false,
  },
]
