'use client';

import {ThemeProvider as NextThemesProvider} from 'next-themes';
import {FC, PropsWithChildren} from 'react';

/*
 * next-themes sets the mode with a script in the HTML of the server, before anything shows. It would do nothing in the
 * browser, where React warns about it.
 */
const scriptProps = typeof window === 'undefined' ? undefined : {type: 'application/json'};

/** Follows the system until the visitor chooses a mode, which the browser then remembers */
const ThemeProvider: FC<PropsWithChildren> = ({children}) => (
  <NextThemesProvider attribute="class" disableTransitionOnChange scriptProps={scriptProps}>
    {children}
  </NextThemesProvider>
);

export default ThemeProvider;
