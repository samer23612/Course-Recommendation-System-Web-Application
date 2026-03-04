import { test, expect } from '@playwright/test';

test('homepage loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toBeVisible();
});

test('login page loads', async ({ page }) => {
  await page.goto('/pages/login.html');
  await expect(page.locator('input[type="email"]')).toBeVisible();
});

test('courses page loads', async ({ page }) => {
  await page.goto('/pages/courses.html');
  await expect(page.locator('h1')).toContainText('Courses');
});
