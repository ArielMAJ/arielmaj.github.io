import {AcademicCapIcon, BuildingOffice2Icon, FlagIcon, SparklesIcon} from '@heroicons/react/24/outline';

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
    'Software Engineer with over five years of experience in backend and distributed systems for banking and fintech. Ph.D. student in Computer Science at UFBA and professor at SENAI CIMATEC.',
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
        <strong className="text-stone-100">Software Engineer</strong> with over five years of experience building
        customer-facing products and scalable backend systems in <strong className="text-stone-100">banking</strong> and{' '}
        <strong className="text-stone-100">fintech</strong>. I also teach undergraduate Computing courses and research
        AI-driven distributed decision making as a Computer Science Ph.D. student.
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
  description: `I work across the full stack with a strong focus on backend architecture, distributed systems, and cloud infrastructure. Alongside delivery, I often act as a technical reference: mentoring peers, reviewing code, and contributing to architectural decisions. I care about maintainable code, reliable systems, and teams that grow together.`,
  aboutItems: [
    {label: 'Nationality', text: 'Brazilian', Icon: FlagIcon},
    {label: 'Interests', text: 'Distributed systems, backend architecture, applied A.I.', Icon: SparklesIcon},
    {label: 'Study', text: 'Ph.D. in Computer Science, UFBA', Icon: AcademicCapIcon},
    {label: 'Employment', text: 'Certisign, SENAI CIMATEC', Icon: BuildingOffice2Icon},
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: 'Backend',
    skills: [
      {name: 'Java (Spring Boot)'},
      {name: 'Node.js (JS/TS)'},
      {name: 'Python (FastAPI, Flask)'},
      {name: 'Elixir'},
      {name: 'REST APIs'},
      {name: 'GraphQL'},
    ],
  },
  {
    name: 'Architecture',
    skills: [
      {name: 'Microservices'},
      {name: 'Microfrontends'},
      {name: 'Event-driven systems'},
      {name: 'Kafka'},
      {name: 'RabbitMQ'},
      {name: 'SOLID & Design Patterns'},
      {name: 'TDD'},
    ],
  },
  {
    name: 'Databases',
    skills: [{name: 'PostgreSQL'}, {name: 'MongoDB'}, {name: 'Redis'}],
  },
  {
    name: 'Cloud & DevOps',
    skills: [
      {name: 'AWS (SQS, SNS, S3)'},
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
    skills: [{name: 'React (JS/TS)'}, {name: 'Vue (JS/TS)'}, {name: 'Angular'}],
  },
  {
    name: 'A.I. & Machine Learning',
    skills: [
      {name: 'LLM API integration'},
      {name: 'TensorFlow & Keras'},
      {name: 'OpenCV'},
      {name: 'Computer vision'},
      {name: 'Transfer learning'},
    ],
  },
  {
    name: 'Languages',
    skills: [{name: 'Portuguese (Native)'}, {name: 'English (C2 Proficient)'}],
  },
  {
    name: 'Certifications',
    skills: [
      {name: "CS50's Introduction to Computer Science"},
      {name: 'Python 3 Programming Specialization'},
      {name: 'Python for Everybody Specialization'},
      {name: 'Launching into Machine Learning'},
      {name: 'EF SET English Certificate (C2)'},
    ],
  },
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
    url: 'https://github.com/ArielMAJ/EdgeSimPy.WEB.Sys',
    image: portfolioImageEdgeSimPy,
  },
  {
    title: 'Finances Manager',
    description: 'A web app to help you keep track of your expenses.',
    technologies: ['Angular', 'Java', 'Spring Boot', 'PostgreSQL'],
    url: 'https://github.com/ArielMAJ/finances-frontend',
    image: porfolioImageFinancesManager,
  },
  {
    title: 'GitHub User Data Visualization',
    description:
      'Search GitHub accounts and explore their data, such as the share of template repositories a user has.',
    technologies: ['Vue', 'TypeScript', 'FastAPI'],
    url: 'https://github.com/ArielMAJ/github-user-data-visualization',
    image: porfolioImageGitHubVisualization,
  },
];

export const education: TimelineItem[] = [
  {
    date: '2024 - 2027',
    location: 'Federal University of Bahia (UFBA)',
    title: 'Ph.D. in Computer Science',
    content: (
      <p>
        Researching <strong>AI-driven distributed decision making</strong>, with interests in edge computing, federated
        learning, and privacy in algorithm design.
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
    location: 'Certisign',
    title: 'Software Engineer',
    content: (
      <ul>
        <li>
          Investigate and fix the root causes of incidents, bugs, and performance bottlenecks in a customer-facing
          system with high-availability and compliance requirements.
        </li>
        <li>
          Cut document search page load <strong>from 120s to under 500ms</strong> by replacing in-memory loads and N+1
          queries with filtered database queries.
        </li>
      </ul>
    ),
  },
  {
    date: '2024 - Present',
    location: 'SENAI CIMATEC University - Salvador, Brazil',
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
    date: '2025 - Aug 2026',
    location: 'IBM - São Paulo, Brazil (Remote)',
    title: 'Software Engineer',
    content: (
      <ul>
        <li>
          Technical lead for a <strong>7-engineer team</strong>, driving architectural decisions, code review standards,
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
    date: '2023 - 2025',
    location: 'Solfácil - São Paulo, Brazil (Remote)',
    title: 'Software Engineer',
    content: (
      <ul>
        <li>
          Built an AI-driven triage system that routes support tickets to specialized agents, resolving{' '}
          <strong>~20% of tickets automatically</strong> and speeding up ~40% more.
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
    date: '2021 - 2023',
    location: 'Federal University of Bahia (UFBA) - Salvador, Brazil',
    title: 'A.I. Researcher',
    content: (
      <ul>
        <li>
          Developed models, curated datasets, and published research applied to Brazil&apos;s public health and public
          transportation systems.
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
