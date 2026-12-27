import {expect} from '@playwright/test';

import {isDark, languages, openPreferences, picturesOf, test} from './helpers';

const projects = ['gestao', 'edgesimpy-web', 'finances-manager', 'github-visualization'];
const expectedPictures = (language: string, mode: string) =>
  // The dark ones in English have no suffix
  projects.map(name => (language === 'en' && mode === 'dark' ? name : `${name}-${language}-${mode}`));

for (const {code, path, texts} of languages) {
  for (const mode of ['light', 'dark'] as const) {
    test(`${code} in ${mode} mode`, async ({page}) => {
      await page.emulateMedia({colorScheme: mode});
      await page.goto(path);
      await expect(page).toHaveTitle(texts.meta.title);
      expect(await page.locator('html').getAttribute('lang')).toBe(code);
      expect(await isDark(page)).toBe(mode === 'dark');
      expect(await picturesOf(page)).toEqual(expectedPictures(code, mode));
      // Nothing is wider than the screen
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  }
}

test('changing the language stays in the same part of the page, and is remembered', async ({page}) => {
  await page.goto('/#portfolio');
  await openPreferences(page);
  await page.getByRole('button', {name: 'Language: English'}).click();
  await page.getByRole('option', {name: 'Español'}).click();
  await expect(page).toHaveURL('/es#portfolio');
  await expect(page.getByRole('heading', {name: 'Proyectos', exact: true})).toBeInViewport();
  await page.goto('/');
  await expect(page).toHaveURL('/es');
});

test('the mode follows the device until someone chooses, and then stays', async ({page}) => {
  await page.goto('/');
  await page.emulateMedia({colorScheme: 'dark'});
  await expect.poll(() => isDark(page)).toBe(true);

  await openPreferences(page);
  const darkMode = page.getByRole('switch', {name: 'Dark mode'});
  await expect(darkMode).toBeChecked();
  await darkMode.click();
  await expect(darkMode).not.toBeChecked();
  expect(await isDark(page)).toBe(false);
  await page.reload();
  expect(await isDark(page)).toBe(false);
});

test('the switch of the mode can be dragged', async ({page}) => {
  await page.goto('/');
  await openPreferences(page);
  const darkMode = page.getByRole('switch', {name: 'Dark mode'});
  // The menu of the phone grows when it opens
  await darkMode.click({trial: true});
  const box = (await darkMode.boundingBox())!;
  const drag = async (from: number, to: number) => {
    const y = box.y + box.height / 2;
    await page.mouse.move(box.x + from, y);
    await page.mouse.down();
    await page.mouse.move(box.x + to, y, {steps: 5});
    await page.mouse.up();
  };
  await drag(16, 26);
  await expect(darkMode).not.toBeChecked();
  await drag(16, 48);
  await expect(darkMode).toBeChecked();
});

test.describe('for who has a browser in another language', () => {
  test.use({locale: 'fr-FR'});

  for (const [country, path] of [
    ['BR', '/pt'],
    ['MX', '/es'],
    ['FR', '/'],
  ]) {
    test(`opens in the language of the country: ${country}`, async ({page}) => {
      await page.setExtraHTTPHeaders({'x-vercel-ip-country': country});
      await page.goto('/');
      await expect(page).toHaveURL(path);
    });
  }
});
