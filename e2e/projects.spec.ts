import {expect} from '@playwright/test';

import {test} from './helpers';

const apps = {
  'ARTA Gestão de Serviços': 'https://gestao.artadevs.tech',
  'EdgeSimPy.WEB': 'https://interface.edgesimpy.artadevs.tech',
  'Finances Manager': 'https://front.finances.artadevs.tech',
  'GitHub User Data Visualization': 'https://gh-viz.artadevs.tech',
};

for (const [title, address] of Object.entries(apps)) {
  test(`opens ${title} in the language and mode of the page`, async ({page}) => {
    // Only what the portfolio does is tested here, without depending on the apps
    await page.route(`${address}/**`, route =>
      route.fulfill({contentType: 'text/html', body: '<html lang="en"><h1>The app</h1></html>'}),
    );
    await page.emulateMedia({colorScheme: 'dark'});
    await page.goto('/pt');
    await page.getByRole('link', {name: title, exact: true}).click();

    const dialog = page.getByRole('dialog', {name: title});
    const expected = `${address}/?language=pt-BR&theme=dark`;
    await expect(dialog.locator('iframe')).toHaveAttribute('src', expected);
    await expect(dialog.frameLocator('iframe').getByText('The app')).toBeVisible();
    await expect(dialog.getByRole('link', {name: 'Abrir em nova aba'})).toHaveAttribute('href', expected);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.getByRole('heading', {name: title})).toBeVisible();
  });
}

test('the platform shows what the apps share, with the code of each service', async ({page}) => {
  await page.goto('/');
  const services = ['SSO', 'Credits', 'Flags', 'Notifications', 'Backoffice.WEB', 'Backoffice.API'];
  for (const service of services) {
    const link = page.getByRole('link', {name: `ARTA.${service} source code on GitHub`});
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', `https://github.com/ArielMAJ/ARTA.${service}`);
  }
});
