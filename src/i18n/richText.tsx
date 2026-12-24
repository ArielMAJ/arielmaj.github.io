import {ReactNode} from 'react';

/** The tags that the texts can use */
export const richText = {
  b: (chunks: ReactNode) => <strong>{chunks}</strong>,
};
