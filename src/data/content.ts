import {
  AcademicCapIcon,
  AdjustmentsHorizontalIcon,
  BanknotesIcon,
  BeakerIcon,
  BuildingOffice2Icon,
  CircleStackIcon,
  CloudIcon,
  ComputerDesktopIcon,
  CpuChipIcon,
  CubeTransparentIcon,
  EnvelopeIcon,
  FireIcon,
  FlagIcon,
  KeyIcon,
  MapIcon,
  ScaleIcon,
  ServerStackIcon,
  SparklesIcon,
  WindowIcon,
} from '@heroicons/react/24/outline';

import type {Locale} from '../i18n/routing';
import type {
  Degree,
  EarlierProject,
  Fact,
  FeaturedProject,
  Highlight,
  Job,
  PlatformService,
  Publication,
  SkillGroup,
} from './types';

/*
 * What is the same in every language. The texts are in `src/messages`, under the ids used here.
 */

export const siteUrl = 'https://ariel.artadevs.tech';

/** The ids of the sections, used in the links of the menu */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Resume: 'resume',
  Portfolio: 'portfolio',
  Publications: 'publications',
  Contact: 'contact',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];
export type NavSectionId = Exclude<SectionId, 'hero'>;

export const navSections: NavSectionId[] = ['about', 'resume', 'portfolio', 'publications', 'contact'];

export const facts: Fact[] = [
  {id: 'nationality', Icon: FlagIcon},
  {id: 'interests', Icon: SparklesIcon},
  {id: 'study', Icon: AcademicCapIcon},
  {id: 'employment', Icon: BuildingOffice2Icon},
];

/** Made from `resume/`. Other sites link to the one in English, so its name can't change */
export const resumeFiles: Record<Locale, string> = {
  en: '/Ariel_Menezes_Resume.pdf',
  'pt-BR': '/Ariel_Menezes_Curriculo_PT.pdf',
  es: '/Ariel_Menezes_Curriculo_ES.pdf',
};

/** The numbers that a recruiter should see first */
export const highlights: Highlight[] = [
  {id: 'tickets', company: 'Solfácil'},
  {id: 'queries', company: 'Certisign'},
  {id: 'team', company: 'IBM'},
];

export const jobs: Job[] = [
  {
    id: 'certisign',
    start: '2026-08',
    bullets: ['certisign.incidents', 'certisign.pageLoad'],
    technologies: [
      'C#',
      'SQL Server',
      'Google Cloud',
      'Pub/Sub',
      'RabbitMQ',
      'Redis',
      'React',
      'Angular',
      'Playwright',
    ],
  },
  {
    id: 'senai',
    start: '2024-02',
    bullets: ['senai.courses', 'senai.teams'],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'MongoDB', 'Docker', 'Kubernetes', 'AWS'],
  },
  {
    id: 'ibm',
    start: '2025-01',
    end: '2026-08',
    bullets: ['ibm.consultant', 'ibm.lead', 'ibm.payments'],
    technologies: ['Java', 'Spring Boot', 'Node.js', 'React', 'AWS', 'IBM Cloud', 'OpenShift'],
  },
  {
    id: 'solfacil',
    start: '2023-05',
    end: '2025-01',
    bullets: ['solfacil.agents', 'solfacil.workers', 'solfacil.retries'],
    technologies: ['Python', 'FastAPI', 'Flask', 'LLM APIs', 'Kafka', 'Elixir', 'Vue', 'PostgreSQL', 'AWS'],
  },
  {
    id: 'ufba',
    start: '2021-03',
    end: '2023-05',
    bullets: ['ufba.models', 'ufba.myeloma', 'ufba.mentoring'],
    technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV'],
  },
];

export const degrees: Degree[] = [
  {id: 'phd', start: '2024'},
  {id: 'masters', start: '2021', end: '2024'},
  {id: 'bachelors', start: '2016', end: '2020'},
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai',
    accent: 'orange',
    Icon: CpuChipIcon,
    skills: [
      {term: 'agents'},
      'MCP',
      {term: 'multiAgent'},
      {term: 'llm'},
      'Tool calling',
      {term: 'context'},
      {term: 'evals'},
      {term: 'observability'},
      'Guardrails',
      'Human-in-the-loop',
      {term: 'multimodal'},
      {term: 'vision'},
      'TensorFlow & Keras',
      'OpenCV',
    ],
  },
  {
    id: 'backend',
    accent: 'sky',
    Icon: ServerStackIcon,
    skills: [
      'Python (FastAPI, Flask)',
      'Java (Spring Boot)',
      'Node.js (JS/TS)',
      'C#',
      'Elixir',
      {term: 'rest'},
      'GraphQL',
    ],
  },
  {
    id: 'architecture',
    accent: 'violet',
    Icon: CubeTransparentIcon,
    skills: [
      {term: 'microservices'},
      {term: 'microfrontends'},
      {term: 'eventDriven'},
      'Kafka',
      'RabbitMQ',
      'Google Pub/Sub',
      {term: 'patterns'},
      'TDD',
    ],
  },
  {
    id: 'databases',
    accent: 'emerald',
    Icon: CircleStackIcon,
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'SQL Server', 'DynamoDB'],
  },
  {
    id: 'cloud',
    accent: 'sky',
    Icon: CloudIcon,
    skills: [
      'AWS (SQS, SNS, S3)',
      'Google Cloud (Functions, Storage)',
      'IBM Cloud',
      'OpenShift',
      'Docker / Podman',
      'Kubernetes',
      'GitHub Actions',
      'Jenkins',
      'ArgoCD',
      'Rancher',
    ],
  },
  {
    id: 'frontend',
    accent: 'orange',
    Icon: WindowIcon,
    skills: ['React (JS/TS)', 'Vue (JS/TS)', 'Angular'],
  },
];

export const spokenLanguages = ['portuguese', 'english'] as const;

export const certifications = [
  "CS50's Introduction to Computer Science (Harvard)",
  'Python 3 Programming (University of Michigan)',
  'Python for Everybody (University of Michigan)',
  'Launching into Machine Learning (Google Cloud)',
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'gestao',
    title: 'ARTA Gestão de Serviços',
    technologies: ['Agentic AI', 'MCP', 'Gemini', 'FastAPI', 'PostgreSQL', 'Redis', 'React Native', 'TypeScript'],
    appUrl: 'https://gestao.artadevs.tech',
    repoUrl: 'https://github.com/ArielMAJ/ARTA.Gestao.Sys',
    Icon: SparklesIcon,
  },
  {
    id: 'edgesimpy',
    title: 'EdgeSimPy.WEB',
    technologies: ['React', 'TypeScript', 'GraphQL', 'Node.js', 'FastAPI', 'PostgreSQL', 'Vercel Blob', 'Docker'],
    appUrl: 'https://interface.edgesimpy.artadevs.tech',
    repoUrl: 'https://github.com/ArielMAJ/EdgeSimPy.WEB.Sys',
    Icon: MapIcon,
  },
];

/** What every app shares. The backoffice is apart, as it controls the others */
export const platformServices: PlatformService[] = [
  {
    id: 'sso',
    name: 'ARTA.SSO',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis'],
    repoUrl: 'https://github.com/ArielMAJ/ARTA.SSO',
    Icon: KeyIcon,
  },
  {
    id: 'credits',
    name: 'ARTA.Credits',
    technologies: ['FastAPI', 'PostgreSQL'],
    repoUrl: 'https://github.com/ArielMAJ/ARTA.Credits',
    Icon: BanknotesIcon,
  },
  {
    id: 'flags',
    name: 'ARTA.Flags',
    technologies: ['FastAPI', 'OpenFeature'],
    repoUrl: 'https://github.com/ArielMAJ/ARTA.Flags',
    Icon: AdjustmentsHorizontalIcon,
  },
  {
    id: 'notifications',
    name: 'ARTA.Notifications',
    technologies: ['FastAPI', 'SMTP'],
    repoUrl: 'https://github.com/ArielMAJ/ARTA.Notifications',
    Icon: EnvelopeIcon,
  },
];

export const backoffice: PlatformService[] = [
  {
    id: 'backofficeWeb',
    name: 'ARTA.Backoffice.WEB',
    technologies: ['React Native', 'TypeScript'],
    repoUrl: 'https://github.com/ArielMAJ/ARTA.Backoffice.WEB',
    Icon: ComputerDesktopIcon,
  },
  {
    id: 'backofficeApi',
    name: 'ARTA.Backoffice.API',
    technologies: ['FastAPI', 'Redis'],
    repoUrl: 'https://github.com/ArielMAJ/ARTA.Backoffice.API',
    Icon: ServerStackIcon,
  },
];

export const earlierProjects: EarlierProject[] = [
  {
    id: 'finances',
    year: 2024,
    title: 'Finances Manager',
    technologies: ['Angular', 'Java', 'Spring Boot', 'PostgreSQL'],
    appUrl: 'https://front.finances.artadevs.tech',
    repoUrl: 'https://github.com/ArielMAJ/finances-frontend',
  },
  {
    id: 'ghviz',
    year: 2023,
    title: 'GitHub User Data Visualization',
    technologies: ['Vue', 'TypeScript', 'FastAPI'],
    appUrl: 'https://gh-viz.artadevs.tech',
    repoUrl: 'https://github.com/ArielMAJ/github-user-data-visualization',
  },
];

/** The titles stay in the language of the papers */
export const publications: Publication[] = [
  {
    id: 'ignis',
    title: 'IGNIS: A Multi-Agent Orchestration Strategy for Latency-Sensitive Smart City Applications',
    authors: [
      {name: 'T. Sales'},
      {name: 'A. Menezes', me: true},
      {name: 'L. Moreira'},
      {name: 'R. Moreira'},
      {name: 'M. L. M. Peixoto'},
    ],
    venue: 'IEEE ISC2',
    year: 2026,
    topics: ['multiAgent', 'edge', 'cities'],
    accent: 'orange',
    Icon: FireIcon,
  },
  {
    id: 'myeloma',
    title:
      'Enhancing diagnostic accuracy of multiple myeloma through ML-driven analysis of hematological slides: new dataset and identification model to support hematologists',
    authors: [
      {name: 'C. L. B. Andrade'},
      {name: 'M. V. Ferreira'},
      {name: 'B. M. Alencar'},
      {name: 'A. M. A. Junior', me: true},
      {name: 'et al.'},
    ],
    venue: 'Scientific Reports',
    year: 2024,
    topics: ['publicHealth', 'deepLearning', 'openSource'],
    accent: 'emerald',
    Icon: BeakerIcon,
    url: 'https://doi.org/10.1038/s41598-024-61420-9',
  },
  {
    id: 'ethics',
    title: 'Ethics of AI: Do the Face Detection Models Act with Prejudice?',
    authors: [
      {name: 'M. V. Ferreira'},
      {name: 'A. Almeida', me: true},
      {name: 'J. P. Canario'},
      {name: 'M. Souza'},
      {name: 'T. Nogueira'},
      {name: 'R. Rios'},
    ],
    venue: 'BRACIS',
    year: 2021,
    topics: ['responsibleAi', 'vision', 'fairness'],
    accent: 'violet',
    Icon: ScaleIcon,
    url: 'https://doi.org/10.1007/978-3-030-91699-2_7',
  },
];
