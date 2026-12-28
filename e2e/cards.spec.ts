import {expect} from '@playwright/test';

import {test} from './helpers';

test('a card stays on the side that the person chose, and selecting text does not flip it', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  const button = page.getByRole('button', {name: 'Flip IGNIS card'});
  const card = button.locator('..');
  const title = card.getByRole('heading', {name: /^IGNIS: A Multi-Agent/});
  await card.scrollIntoViewIfNeeded();
  await expect(button).toHaveAttribute('aria-pressed', 'false');

  if (!isMobile) {
    await card.hover();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    // Past the time in which a click only confirms the hover
    await page.waitForTimeout(800);
  } else await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  await page.waitForTimeout(900);

  if (isMobile) return;
  const box = (await title.boundingBox())!;
  await page.mouse.move(box.x + 5, box.y + 12);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width - 5, box.y + box.height - 8, {steps: 8});
  await page.mouse.up();
  const selected = await page.evaluate(() => getSelection()!.toString());
  expect(selected).toContain('Orchestration');
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  // Leaving and coming back keeps the front
  await page.mouse.move(0, 0);
  await card.hover();
  await expect(button).toHaveAttribute('aria-pressed', 'false');
});
