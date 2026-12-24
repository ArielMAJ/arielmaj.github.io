import {Accent} from '../data/dataDef';

export const accents: Record<Accent, {back: string; glow: string; icon: string; text: string}> = {
  emerald: {
    back: 'from-emerald-700 via-emerald-800 to-teal-950',
    glow: 'from-emerald-500/35',
    icon: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/40',
    text: 'text-emerald-300',
  },
  orange: {
    back: 'from-orange-700 via-orange-800 to-rose-950',
    glow: 'from-orange-500/35',
    icon: 'bg-orange-500/15 text-orange-300 ring-orange-400/40',
    text: 'text-orange-300',
  },
  sky: {
    back: 'from-sky-700 via-sky-800 to-indigo-950',
    glow: 'from-sky-500/35',
    icon: 'bg-sky-500/15 text-sky-300 ring-sky-400/40',
    text: 'text-sky-300',
  },
  violet: {
    back: 'from-violet-700 via-violet-800 to-purple-950',
    glow: 'from-violet-500/35',
    icon: 'bg-violet-500/15 text-violet-300 ring-violet-400/40',
    text: 'text-violet-300',
  },
};
