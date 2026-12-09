import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should load the home page', async ({ page }) => {
    await page.goto('/');

    // Check that the main heading is visible
    await expect(page.getByRole('heading', { name: /Agent Origami/i })).toBeVisible();
  });

  test('should navigate to beginner level', async ({ page }) => {
    await page.goto('/');

    // Click on "Start Learning" or beginner button
    const beginnerButton = page.getByRole('button', { name: /beginner/i }).first();
    await beginnerButton.click();

    // Verify navigation
    await expect(page).toHaveURL(/\/learn\/beginner/);
  });

  test('should navigate to difficulty selection', async ({ page }) => {
    await page.goto('/');

    // Look for difficulty selection link/button
    const difficultyLink = page.locator('text=/difficulty|select.*level/i').first();
    if (await difficultyLink.isVisible()) {
      await difficultyLink.click();
      await expect(page).toHaveURL(/\/difficulty/);
    }
  });
});
