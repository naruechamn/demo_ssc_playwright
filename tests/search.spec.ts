import { test, expect } from '@playwright/test';

test('Search Job ID: R37156', async ({ page }) => {
  await page.goto('https://wd1.myworkdaysite.com/recruiting/ssctech/SSCTechnologies');
  await page.locator('input[data-automation-id="keywordSearchInput"]').fill('R37156');
  await page.locator('button[data-automation-id="keywordSearchButton"]').click();
  await page.waitForTimeout(3000); // Waits for 3 seconds
  await expect(page.locator('button[data-automation-id="q-0-pill"]')).toContainText('Search: "R37156"');
  await expect(page.locator('a[data-automation-id="jobTitle"]')).toContainText('Full Stack QA Tester');
  await expect(page.locator('ul[data-automation-id="subtitle"]')).toContainText('R37156');
});

test('Search Job Title: Full Stack QA Tester', async ({ page }) => {
  await page.goto('https://wd1.myworkdaysite.com/recruiting/ssctech/SSCTechnologies');
  await page.locator('input[data-automation-id="keywordSearchInput"]').fill('Full Stack QA Tester');
  await page.locator('button[data-automation-id="keywordSearchButton"]').click();
  await page.waitForTimeout(3000); // Waits for 3 seconds
  await expect(page.locator('button[data-automation-id="q-0-pill"]')).toContainText('Search: "Full Stack QA Tester"');
});

test('Search Job ID: R99999 (Not Found)', async ({ page }) => {
  await page.goto('https://wd1.myworkdaysite.com/recruiting/ssctech/SSCTechnologies');
  await page.locator('input[data-automation-id="keywordSearchInput"]').fill('R99999');
  await page.locator('button[data-automation-id="keywordSearchButton"]').click();
  await page.waitForTimeout(3000); // Waits for 3 seconds
  await expect(page.locator('button[data-automation-id="q-0-pill"]')).toContainText('Search: "R99999"');
  await expect(page.locator('span[data-automation-id="jobNoJobsErrorMessage"]')).toContainText('There are no job openings at this time');
});