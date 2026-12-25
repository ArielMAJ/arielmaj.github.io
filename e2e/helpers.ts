import {expect, Page, test as base} from '@playwright/test';

import en from '../src/messages/en.json';
import es from '../src/messages/es.json';
import pt from '../src/messages/pt-BR.json';

export const languages = [
  {code: 'en', path: '/', name: 'English', texts: en},
  {code: 'pt-BR', path: '/pt', name: 'Português', texts: pt},
  {code: 'es', path: '/es', name: 'Español', texts: es},
] as const;

/** Fails when the page has an error, or tries to load something that its policy blocks */
export const test = base.extend<{problems: string[]}>({
  problems: [
    async ({page}, use) => {
      const problems: string[] = [];
      page.on('console', message => message.type() === 'error' && problems.push(message.text()));
      page.on('pageerror', error => problems.push(error.message));
      await use(problems);
      expect(problems).toEqual([]);
    },
    {auto: true},
  ],
});

/** On a phone, the language and the mode are inside the menu */
export const openPreferences = async (page: Page, texts: (typeof languages)[number]['texts'] = en) => {
  const menu = page.getByRole('button', {name: texts.nav.openMenu});
  if (await menu.isVisible()) await menu.click();
};

export const isDark = (page: Page) => page.evaluate(() => document.documentElement.classList.contains('dark'));

/** The names of the pictures of the projects that show, such as `gestao-es-light` */
export const picturesOf = async (page: Page) => {
  const pictures = page.locator('#portfolio article img:visible');
  await expect(pictures).toHaveCount(4);
  const names: string[] = [];
  for (const picture of await pictures.all()) {
    await picture.scrollIntoViewIfNeeded();
    await expect
      .poll(() => picture.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth))
      .toBeTruthy();
    const address = await picture.evaluate((image: HTMLImageElement) => decodeURIComponent(image.currentSrc));
    names.push(/media\/([\w-]+?)\./.exec(address)?.[1] ?? address);
  }
  return names;
};
