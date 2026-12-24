import {
  AcademicCapIcon,
  BeakerIcon,
  BuildingOffice2Icon,
  CircleStackIcon,
  CloudIcon,
  CpuChipIcon,
  CubeTransparentIcon,
  FireIcon,
  FlagIcon,
  ScaleIcon,
  ServerStackIcon,
  SparklesIcon,
  WindowIcon,
} from '@heroicons/react/24/outline';

import GithubIcon from '../components/Icon/GithubIcon';
import InstagramIcon from '../components/Icon/InstagramIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import heroImage from '../images/header-background.webp';
import portfolioImageEdgeSimPy from '../images/portfolio/edgesimpy-web.png';
import porfolioImageFinancesManager from '../images/portfolio/finances-manager.png';
import porfolioImageGitHubVisualization from '../images/portfolio/github-visualization.png';
import profilepic from '../images/profilepic.png';
import testimonialImage from '../images/testimonial.webp';
import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  Publication,
  ResumeHighlight,
  ResumeList,
  SkillGroup,
  Social,
  TestimonialSection,
  TimelineItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Ariel Menezes | Software Engineer',
  description:
    'Software Engineer and AI researcher with over five years of experience, building backend systems and AI agents for banking and fintech. Ph.D. student at UFBA and professor at SENAI CIMATEC.',
};

export const siteUrl = 'https://ariel.artadevs.tech';

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Publications: 'publications',
  Resume: 'resume',
  Skills: 'skills',
  Stats: 'stats',
  Testimonials: 'testimonials',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: `I'm Ariel Menezes.`,
  description: (
    <>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        <strong className="text-stone-100">Software Engineer</strong> and AI researcher with over five years of
        experience, taking <strong className="text-stone-100">AI agents</strong> and{' '}
        <strong className="text-stone-100">backend systems</strong> from requirements to production in banking and
        fintech. I also teach Computing at university and research multi-agent systems as a Computer Science Ph.D.
        student.
      </p>
    </>
  ),
  actions: [
    {
      href: `#${SectionId.Resume}`,
      text: 'Experience',
      primary: true,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Contact',
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: `I build backend and AI systems that solve everyday business problems. At a fintech, I built an agentic system that resolves about 20% of support tickets on its own. At IBM, I worked as a consultant for a major Brazilian bank and technically led a team of seven engineers. I like joining a problem early, talking to the people who have it, and staying with the solution until it runs reliably in production.`,
  aboutItems: [
    {label: 'Nationality', text: 'Brazilian', Icon: FlagIcon},
    {label: 'Interests', text: 'AI agents, distributed systems, backend architecture', Icon: SparklesIcon},
    {label: 'Study', text: 'Ph.D. in Computer Science, UFBA', Icon: AcademicCapIcon},
    {label: 'Employment', text: 'Engineer at Certisign and professor at SENAI CIMATEC', Icon: BuildingOffice2Icon},
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: 'AI & Machine Learning',
    accent: 'orange',
    highlight: 'Built agents that resolve ~20% of support tickets on their own.',
    Icon: CpuChipIcon,
    skills: [
      {name: 'AI agents'},
      {name: 'LLM API integration'},
      {name: 'Agentic workflows'},
      {name: 'Multi-agent systems'},
      {name: 'Computer vision'},
      {name: 'TensorFlow & Keras'},
      {name: 'OpenCV'},
    ],
  },
  {
    name: 'Backend',
    accent: 'sky',
    highlight: 'Built payments and lending services for a platform with R$ 5.6 billion in rural credit in 2025.',
    Icon: ServerStackIcon,
    skills: [
      {name: 'Python (FastAPI, Flask)'},
      {name: 'Java (Spring Boot)'},
      {name: 'Node.js (JS/TS)'},
      {name: 'C#'},
      {name: 'Elixir'},
      {name: 'REST APIs'},
      {name: 'GraphQL'},
    ],
  },
  {
    name: 'Architecture',
    accent: 'violet',
    highlight: 'Built a Kafka retry pipeline that recovers hundreds of failed payments per month.',
    Icon: CubeTransparentIcon,
    skills: [
      {name: 'Microservices'},
      {name: 'Microfrontends'},
      {name: 'Event-driven systems'},
      {name: 'Kafka'},
      {name: 'RabbitMQ'},
      {name: 'Google Pub/Sub'},
      {name: 'SOLID & Design Patterns'},
      {name: 'TDD'},
    ],
  },
  {
    name: 'Databases',
    accent: 'emerald',
    highlight: 'Cut a page load from 120s to under 500ms by fixing its queries.',
    Icon: CircleStackIcon,
    skills: [
      {name: 'PostgreSQL'},
      {name: 'MongoDB'},
      {name: 'Redis'},
      {name: 'MySQL'},
      {name: 'SQL Server'},
      {name: 'DynamoDB'},
    ],
  },
  {
    name: 'Cloud & DevOps',
    accent: 'sky',
    highlight: 'Shipped banking software on AWS and OpenShift at IBM.',
    Icon: CloudIcon,
    skills: [
      {name: 'AWS (SQS, SNS, S3)'},
      {name: 'Google Cloud (Functions, Storage)'},
      {name: 'IBM Cloud'},
      {name: 'OpenShift'},
      {name: 'Docker / Podman'},
      {name: 'Kubernetes'},
      {name: 'GitHub Actions'},
      {name: 'Jenkins'},
      {name: 'ArgoCD'},
      {name: 'Rancher'},
    ],
  },
  {
    name: 'Frontend',
    accent: 'orange',
    highlight: 'Used all three in the projects below: React, Vue, and Angular.',
    Icon: WindowIcon,
    skills: [{name: 'React (JS/TS)'}, {name: 'Vue (JS/TS)'}, {name: 'Angular'}],
  },
];

/** The rest of the resume that fits in a line */
export const resumeLists: ResumeList[] = [
  {title: 'Languages', items: ['Portuguese (native)', 'English (C2, 80/100 on the EF SET test)']},
  {
    title: 'Certifications',
    items: [
      "CS50's Introduction to Computer Science (Harvard)",
      'Python 3 Programming (University of Michigan)',
      'Python for Everybody (University of Michigan)',
      'Launching into Machine Learning (Google Cloud)',
    ],
  },
];

export const resumeFile = '/Ariel_Menezes_Resume.pdf';

/** The numbers that a recruiter should see first */
export const resumeHighlights: ResumeHighlight[] = [
  {value: '~20%', label: 'of support tickets resolved by the AI agents I built', source: 'Solfácil'},
  {
    value: 'Up to 900x faster',
    label: 'database queries, cutting a page load from 120s to under 0.5s',
    source: 'Certisign',
  },
  {value: '7 engineers', label: 'in the team I technically led for a major bank', source: 'IBM'},
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: 'EdgeSimPy.WEB',
    description:
      'A microservices platform for configuring, running, and visualizing Edge Computing simulations, built around the EdgeSimPy simulator.',
    technologies: ['React', 'TypeScript', 'GraphQL', 'Node.js', 'FastAPI', 'Docker'],
    appUrl: 'https://interface.edgesimpy.artadevs.tech',
    repoUrl: 'https://github.com/ArielMAJ/EdgeSimPy.WEB.Sys',
    image: portfolioImageEdgeSimPy,
  },
  {
    title: 'Finances Manager',
    description: 'A web app to help you keep track of your expenses.',
    technologies: ['Angular', 'Java', 'Spring Boot', 'PostgreSQL'],
    appUrl: 'https://front.finances.artadevs.tech',
    repoUrl: 'https://github.com/ArielMAJ/finances-frontend',
    image: porfolioImageFinancesManager,
  },
  {
    title: 'GitHub User Data Visualization',
    description:
      'Search GitHub accounts and explore their data, such as the share of template repositories a user has.',
    technologies: ['Vue', 'TypeScript', 'FastAPI'],
    appUrl: 'https://gh-viz.artadevs.tech',
    repoUrl: 'https://github.com/ArielMAJ/github-user-data-visualization',
    image: porfolioImageGitHubVisualization,
  },
];

/**
 * Publications section
 */
export const publications: Publication[] = [
  {
    title: 'IGNIS: A Multi-Agent Orchestration Strategy for Latency-Sensitive Smart City Applications',
    shortTitle: 'IGNIS',
    authors: [
      {name: 'T. Sales'},
      {name: 'A. Menezes', me: true},
      {name: 'L. Moreira'},
      {name: 'R. Moreira'},
      {name: 'M. L. M. Peixoto'},
    ],
    venue: 'IEEE ISC2',
    year: 2026,
    summary:
      'Applications that need fast answers struggle with distant clouds. IGNIS is a decentralized system of autonomous agents that cooperate to decide where each service runs at the network edge, and when it should move.',
    result: {
      value: '8.7x',
      label: 'lower average latency',
      text: 'The best case in simulations with the cloud available. IGNIS also broke fewer response-time limits than Thea and Tetris, the two state-of-the-art strategies it was benchmarked against.',
    },
    topics: ['Multi-agent systems', 'Edge computing', 'Smart cities'],
    accent: 'orange',
    Icon: FireIcon,
  },
  {
    title:
      'Enhancing diagnostic accuracy of multiple myeloma through ML-driven analysis of hematological slides: new dataset and identification model to support hematologists',
    shortTitle: 'Multiple myeloma diagnosis',
    authors: [
      {name: 'C. L. B. Andrade'},
      {name: 'M. V. Ferreira'},
      {name: 'B. M. Alencar'},
      {name: 'A. M. A. Junior', me: true},
      {name: 'et al.'},
    ],
    venue: 'Scientific Reports',
    year: 2024,
    summary:
      'Multiple myeloma is a blood cancer that specialists look for in images of bone marrow. We built a dataset labeled by cell and a deep learning model that finds the plasma cells for them.',
    result: {
      value: '3,822',
      label: 'labeled cells in 512 images',
      text: 'The new dataset was used to train a YOLOv7 model, which reached an average F1 score of 0.81 in 10-fold cross-validation.',
    },
    topics: ['Deep learning', 'Healthcare', 'New dataset'],
    accent: 'emerald',
    Icon: BeakerIcon,
    url: 'https://doi.org/10.1038/s41598-024-61420-9',
  },
  {
    title: 'Ethics of AI: Do the Face Detection Models Act with Prejudice?',
    shortTitle: 'Ethics of AI',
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
    summary:
      'We tested whether face detection models work equally well for everyone, using images from a real system that prevents fraud on public transportation in Salvador, Brazil.',
    result: {
      value: '1,038',
      label: 'real-world images in a fairness audit',
      text: 'Specialists labeled the images, and statistical tests compared YOLO, MTCNN, and ResNet across demographic groups. Accuracy was not equal for everyone, which shows why AI systems need fairness checks before they are deployed.',
    },
    topics: ['AI ethics', 'Computer vision', 'Fairness'],
    accent: 'violet',
    Icon: ScaleIcon,
    url: 'https://doi.org/10.1007/978-3-030-91699-2_7',
  },
];

export const education: TimelineItem[] = [
  {
    date: '2024 - Present',
    location: 'Federal University of Bahia (UFBA)',
    title: 'Ph.D. in Computer Science',
    content: (
      <p>
        Researching <strong>multi-agent systems</strong> for distributed decision making, with a focus on placing and
        migrating services in edge computing environments.
      </p>
    ),
  },
  {
    date: '2021 - 2024',
    location: 'Federal University of Bahia (UFBA)',
    title: "Master's in Computer Science",
    content: (
      <p>
        Applied research in Machine Learning and Computer Vision, with projects and publications covering{' '}
        <strong>classification, object detection, and recognition</strong>.
      </p>
    ),
  },
  {
    date: '2016 - 2020',
    location: 'Salvador University (UNIFACS)',
    title: "Bachelor's in Electrical Engineering",
    content: (
      <p>
        Where I started programming, from C and microcontrollers to Python. For my final project I built a{' '}
        <strong>Convolutional Neural Network</strong> from scratch to classify panoramic dental radiographs, covering
        the full pipeline from data collection to evaluation.
      </p>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: 'Aug 2026 - Present',
    location: 'Certisign - São Paulo, Brazil',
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
    title: 'Software Engineer',
    content: (
      <ul>
        <li>
          Investigate and fix the root causes of incidents, bugs, and performance bottlenecks in a customer-facing
          system with high-availability and compliance requirements.
        </li>
        <li>
          Cut document search page load <strong>from 120s to under 500ms</strong>, with the main query{' '}
          <strong>~900x faster</strong>, by replacing in-memory loads and N+1 queries with filtered database queries.
        </li>
        <li>
          Work across the stack, from React and Angular interfaces to <strong>event-driven services</strong> on Google
          Cloud, using Cloud Functions, Pub/Sub, and Cloud Storage.
        </li>
      </ul>
    ),
  },
  {
    date: 'Feb 2024 - Present',
    location: 'SENAI CIMATEC University - Salvador, Brazil',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'MongoDB', 'Docker', 'Kubernetes', 'AWS'],
    title: 'Professor',
    content: (
      <ul>
        <li>
          Teach undergraduate courses in Artificial Intelligence, Web Development, Operations, Cloud, and Security.
        </li>
        <li>
          Guided <strong>more than five student teams</strong> delivering production applications for industry partners
          such as Ford Motor Company Brasil, from requirements to deployment.
        </li>
      </ul>
    ),
  },
  {
    date: 'Jan 2025 - Aug 2026',
    location: 'IBM - São Paulo, Brazil (Remote)',
    technologies: ['Java', 'Spring Boot', 'Node.js', 'React', 'AWS', 'IBM Cloud', 'OpenShift'],
    title: 'Software Engineer',
    content: (
      <ul>
        <li>
          Consultant for a <strong>major Brazilian bank</strong>, shaping solutions with architects and product teams,
          then building them.
        </li>
        <li>
          Technically led a <strong>7-engineer team</strong>, driving architectural decisions, code review standards,
          and pair programming.
        </li>
        <li>
          Built event-driven payments and lending services on a platform that originated <strong>R$ 5.6 billion</strong>{' '}
          in rural credit in 2025, including idempotent REST APIs and backoff-based retry pipelines.
        </li>
      </ul>
    ),
  },
  {
    date: 'May 2023 - Jan 2025',
    location: 'Solfácil - São Paulo, Brazil (Remote)',
    technologies: ['Python', 'FastAPI', 'Flask', 'LLM APIs', 'Kafka', 'Elixir', 'Vue', 'PostgreSQL', 'AWS'],
    title: 'Software Engineer',
    content: (
      <ul>
        <li>
          Built an agentic AI system that routes support tickets to specialized agents, which resolve them, diagnose the
          root cause, or answer from live data. It resolves <strong>~20% of tickets automatically</strong> and speeds up
          ~40% more.
        </li>
        <li>
          Created self-healing workers for legacy-system failures; combined with the AI automation, they cut manual
          ticket volume by <strong>~30%</strong>.
        </li>
        <li>
          Automated failed-payment recovery with an idempotent Kafka retry pipeline, recovering{' '}
          <strong>hundreds of payments per month</strong> without duplicates.
        </li>
      </ul>
    ),
  },
  {
    date: 'Mar 2021 - May 2023',
    location: 'Federal University of Bahia (UFBA) - Salvador, Brazil',
    technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV'],
    title: 'AI Researcher (full-time)',
    content: (
      <ul>
        <li>
          Built datasets and trained and deployed <strong>computer vision models</strong> for public health and public
          transportation in Brazil.
        </li>
        <li>
          Co-authored a deep learning model and dataset supporting multiple myeloma diagnosis, published in{' '}
          <strong>Scientific Reports</strong>.
        </li>
        <li>Mentored peers and worked as a teaching assistant.</li>
      </ul>
    ),
  },
];

/**
 * Testimonial section
 */
export const testimonial: TestimonialSection = {
  imageSrc: testimonialImage,
  testimonials: [
    // {
    //   name: '',
    //   text: '',
    //   image: '',
    // },
  ],
};

/**
 * Contact section
 */

export const contactEmail = 'almeidajr.ariel@gmail.com';

export const contact: ContactSection = {
  headerText: 'Get in touch!',
  description:
    'If you have any questions or would like to work together on something interesting, feel free to send me a message.',
  items: [
    {
      type: ContactType.Email,
      text: contactEmail,
      href: `mailto:${contactEmail}`,
    },
    {
      type: ContactType.LinkedIn,
      text: 'ariel-menezes',
      href: 'https://www.linkedin.com/in/ariel-menezes/',
    },
    {
      type: ContactType.Instagram,
      text: '@ariel.menezes.aj',
      href: 'https://www.instagram.com/ariel.menezes.aj/',
    },
    {
      type: ContactType.Github,
      text: 'ArielMAJ',
      href: 'https://github.com/ArielMAJ',
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [
  {label: 'Github', Icon: GithubIcon, href: 'https://github.com/ArielMAJ'},
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/ariel-menezes/'},
  {label: 'Instagram', Icon: InstagramIcon, href: 'https://www.instagram.com/ariel.menezes.aj/'},
];
