import type {StaticImageData} from 'next/image';
import type {ComponentType, SVGProps} from 'react';

import type {Messages} from '../i18n/messages';

export type Icon = ComponentType<Pick<SVGProps<SVGSVGElement>, 'aria-hidden' | 'className'>>;

/** The ids of the texts, so a wrong one doesn't compile */
type JobMessages = Messages['resume']['jobs'];
type JobId = keyof JobMessages;
type JobBullet = {[Id in JobId]: `${Id}.${Exclude<keyof JobMessages[Id], 'place' | 'title'> & string}`}[JobId];
type SkillTerm = keyof Messages['skills']['terms'];

/** A year, or a year and a month */
export type PartialDate = `${number}-${number}` | `${number}`;

export interface Fact {
  id: keyof Messages['about']['facts'];
  Icon: Icon;
}

export interface Highlight {
  id: keyof Messages['resume']['highlights'];
  company: string;
}

export interface Period {
  start: PartialDate;
  /** Without it, the period hasn't ended */
  end?: PartialDate;
}

export interface Job extends Period {
  id: JobId;
  bullets: JobBullet[];
  technologies: string[];
}

export interface Degree extends Period {
  id: keyof Messages['resume']['degrees'];
}

export type Accent = 'emerald' | 'orange' | 'sky' | 'violet';

/** Names of technologies are plain texts, and `term` is for what each language says differently */
export type Skill = string | {term: SkillTerm};

export interface SkillGroup {
  id: keyof Messages['skills']['groups'];
  accent: Accent;
  Icon: Icon;
  skills: Skill[];
}

export type ProjectId = keyof Messages['projects']['items'];

/** The same page of the app in each mode */
export type ProjectPicture = Record<'light' | 'dark', StaticImageData>;

export interface Project {
  id: ProjectId;
  title: string;
  technologies: string[];
  appUrl: string;
  repoUrl: string;
}

export interface FeaturedProject extends Project {
  id: keyof Messages['projects']['platform']['apps'];
  Icon: Icon;
}

export interface EarlierProject extends Project {
  year: number;
}

export interface PlatformService {
  id: keyof Messages['projects']['platform']['items'];
  name: string;
  technologies: string[];
  repoUrl: string;
  Icon: Icon;
}

export interface Publication {
  id: keyof Messages['publications']['items'];
  title: string;
  authors: {name: string; me?: boolean}[];
  venue: string;
  year: number;
  topics: (keyof Messages['publications']['topics'])[];
  accent: Accent;
  Icon: Icon;
  url?: string;
}
