await page.goto('https://playwright.dev/');
await expect(page).toHaveTitle(/Playwright/);
