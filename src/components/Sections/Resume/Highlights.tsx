import {ArrowDownTrayIcon} from '@heroicons/react/24/outline';
import {FC, memo} from 'react';

import {resumeFile, resumeHighlights} from '../../../data/data';

/** The best results in a glance, and the resume to download */
const Highlights: FC = memo(() => (
  <div className="flex flex-col items-center gap-y-6 pb-12">
    <ul className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
      {resumeHighlights.map(({value, label, source}) => (
        <li className="flex flex-col rounded-2xl bg-white p-5 shadow-md ring-1 ring-neutral-200" key={value}>
          <span className="text-3xl font-extrabold tracking-tight text-orange-600">{value}</span>
          <span className="pt-1 text-neutral-700">{label}</span>
          <span className="mt-auto pt-3 text-sm font-medium text-neutral-500">{source}</span>
        </li>
      ))}
    </ul>
    <a
      className="flex items-center gap-x-2 rounded-full bg-orange-600 px-6 py-3 font-bold text-white shadow-md transition-colors hover:bg-orange-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
      download
      href={resumeFile}>
      <ArrowDownTrayIcon aria-hidden="true" className="h-5 w-5" />
      Download resume (PDF)
    </a>
  </div>
));

Highlights.displayName = 'Highlights';
export default Highlights;
