import {FC, memo} from 'react';

import LanguageMenu from './LanguageMenu';
import ThemeSwitch from './ThemeSwitch';

/** The language and the light or dark mode */
const Preferences: FC = memo(() => (
  <div className="flex items-center gap-x-2">
    <LanguageMenu />
    <ThemeSwitch />
  </div>
));

Preferences.displayName = 'Preferences';
export default Preferences;
