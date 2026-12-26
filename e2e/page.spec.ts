import {readFile} from 'node:fs/promises';

import {expect} from '@playwright/test';

import {languages, test} from './helpers';

for (const {code, path, texts} of languages) {
  test(`the contact form writes the email in ${code}`, async ({page}) => {
    await page.addInitScript(() => {
      // Tests have no email app to open
      const target = window as unknown as {navigation: EventTarget; mail?: string};
      target.navigation.addEventListener('navigate', event => {
        const {url} = (event as Event & {destination: {url: string}}).destination;
        if (url.startsWith('mailto:')) target.mail = url;
      });
    });
    await page.goto(path);
    const {contact} = texts;
    const form = page.locator('form');
    const send = form.getByRole('button', {name: contact.send});
    await form.getByLabel(contact.name).fill('Ana & João');
    await form.getByLabel(contact.email).fill('not an email');
    await form.getByLabel(contact.message).fill('Olá!\nTudo bem? 100%');
    const mail = () => page.evaluate(() => (window as unknown as {mail?: string}).mail);
    await send.click();
    expect(await mail()).toBeUndefined();

    await form.getByLabel(contact.email).fill('ana@example.com');
    await send.click();
    await expect.poll(mail).toBeTruthy();
    const address = new URL((await mail())!);
    expect(address.searchParams.get('subject')).toBe(contact.subject.replace('{name}', 'Ana & João'));
    expect(address.searchParams.get('body')).toBe('Olá!\nTudo bem? 100%\n\nAna & João\nana@example.com');
  });
}

const resumes = {
  en: 'Ariel_Menezes_Resume.pdf',
  'pt-BR': 'Ariel_Menezes_Curriculo_PT.pdf',
  es: 'Ariel_Menezes_Curriculo_ES.pdf',
};

for (const {code, path, texts} of languages) {
  test(`the resume downloads in ${code}`, async ({page}) => {
    await page.goto(path);
    const download = page.waitForEvent('download');
    await page.getByRole('link', {name: texts.resume.download}).click();
    const file = await download;
    expect(file.suggestedFilename()).toBe(resumes[code]);
    const pdf = await readFile(await file.path());
    expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
    expect(pdf.equals(await readFile(`public/${resumes[code]}`))).toBe(true);
  });
}

test('every link leads somewhere', async ({page, request, baseURL}) => {
  await page.goto('/');
  const links = await page
    .locator('a')
    .evaluateAll((all: HTMLAnchorElement[]) =>
      all.map(({href, target, rel}) => ({href, target, rel, section: href.split('#')[1]})),
    );
  expect(links.length).toBeGreaterThan(20);
  for (const {href, target, rel, section} of links) {
    if (section) await expect(page.locator(`[id="${section}"]`)).toHaveCount(1);
    else if (href.startsWith(baseURL!)) expect((await request.get(href)).status(), href).toBe(200);
    else expect(href).toMatch(/^(https:|mailto:)/);
    if (target === '_blank') expect(rel, href).toContain('noopener');
  }
});

test('search engines find the pages', async ({request}) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of ['', '/pt', '/es']) expect(sitemap).toContain(`https://ariel.artadevs.tech${path}`);
  expect((await request.get('/robots.txt')).status()).toBe(200);
  expect((await request.get('/nothing-here')).status()).toBe(404);
});

test.describe('security', () => {
  test('every page says what it allows', async ({request}) => {
    for (const path of ['/', '/pt', '/nothing-here', '/robots.txt']) {
      const headers = (await request.get(path)).headers();
      expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
      expect(headers['strict-transport-security']).toBeTruthy();
      expect(headers['x-content-type-options']).toBe('nosniff');
      expect(headers['x-powered-by']).toBeUndefined();
    }
  });

  test('blocks the scripts of others, and sending data out', async ({page, problems}) => {
    await page.route('https://other.example/**', route =>
      route.fulfill({contentType: 'text/javascript', body: 'window.hacked = true'}),
    );
    await page.goto('/');
    const result = await page.evaluate(async () => {
      const script = document.createElement('script');
      script.src = 'https://other.example/code.js';
      const wasBlocked = await new Promise(resolve => {
        script.onerror = () => resolve(true);
        script.onload = () => resolve(false);
        document.head.append(script);
      });
      const sent = await fetch('https://other.example/data').then(
        () => true,
        () => false,
      );
      return {wasBlocked, sent};
    });
    expect(result).toEqual({wasBlocked: true, sent: false});
    // The browser told about both, as it should
    problems.length = 0;
  });
});
