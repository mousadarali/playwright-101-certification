// SETUP CHECK — written by Claude (not an exercise).
// Only proves that Playwright + the installed Chrome work on this computer.
import { test, expect } from '@playwright/test';

test('setup check: Selenium Playground opens', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground/');
  await expect(page).toHaveTitle(/Selenium Grid Online|Playground/i);
});
