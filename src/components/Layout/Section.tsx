import classNames from 'classnames';
import {FC, memo, PropsWithChildren} from 'react';

import {SectionId} from '../../data/content';

const Section: FC<PropsWithChildren<{sectionId: SectionId; noPadding?: boolean; className?: string}>> = memo(
  ({children, sectionId, noPadding = false, className}) => (
    <section className={classNames(className, {'px-4 py-16 md:py-24 lg:px-8': !noPadding})} id={sectionId}>
      <div className={classNames({'mx-auto max-w-(--breakpoint-lg)': !noPadding})}>{children}</div>
    </section>
  ),
);

Section.displayName = 'Section';
export default Section;
