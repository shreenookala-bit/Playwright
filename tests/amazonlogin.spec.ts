import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('sam');
  await page.getByRole('button', { name: 'samsung s24 ultra 5g mobile' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Galaxy M56 5G Mobile (Light' }).click();
  const page1 = await page1Promise;
});