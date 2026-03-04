import { test, expect } from '@playwright/test';

test('homepage loads', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173/');
  await expect(page.locator('body')).toBeVisible();
});

test('login page loads', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173/pages/login.html');
  await expect(page.locator('input[type="email"]')).toBeVisible();
});

test('courses page loads', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173/pages/courses.html');
  await expect(page.locator('h1')).toContainText('Courses');
});
