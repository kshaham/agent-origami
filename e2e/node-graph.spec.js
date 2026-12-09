import { test, expect } from '@playwright/test';

test.describe('Node Graph Builder (Intermediate Level)', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the intermediate level page
    await page.goto('/learn/intermediate');
  });

  test('should display the Node Graph Builder', async ({ page }) => {
    // Wait for React Flow to load
    await page.waitForSelector('.react-flow', { timeout: 10000 });

    // Check if controls are visible
    await expect(page.locator('.react-flow__controls')).toBeVisible();
  });

  test('should add nodes to the canvas', async ({ page }) => {
    await page.waitForSelector('.react-flow', { timeout: 10000 });

    // Find and click on an "Input" block button
    const inputButton = page.getByRole('button', { name: /input/i }).first();
    await inputButton.click();

    // Verify a node was added to the canvas
    const nodes = page.locator('.react-flow__node');
    await expect(nodes).toHaveCount(1);
  });

  test('should add multiple nodes', async ({ page }) => {
    await page.waitForSelector('.react-flow', { timeout: 10000 });

    // Add input node
    await page.getByRole('button', { name: /input/i }).first().click();

    // Add LLM node
    await page.getByRole('button', { name: /llm/i }).first().click();

    // Add output node
    await page
      .getByRole('button', { name: /output/i })
      .first()
      .click();

    // Verify 3 nodes were added
    const nodes = page.locator('.react-flow__node');
    await expect(nodes).toHaveCount(3);
  });

  test('should clear the canvas', async ({ page }) => {
    await page.waitForSelector('.react-flow', { timeout: 10000 });

    // Add some nodes first
    await page.getByRole('button', { name: /input/i }).first().click();
    await page.getByRole('button', { name: /llm/i }).first().click();

    // Click "Clear Canvas" button
    const clearButton = page.getByRole('button', { name: /clear canvas/i });
    await clearButton.click();

    // Verify nodes are gone
    const nodes = page.locator('.react-flow__node');
    await expect(nodes).toHaveCount(0);
  });

  test('should display minimap', async ({ page }) => {
    await page.waitForSelector('.react-flow', { timeout: 10000 });

    // Check if minimap is visible
    await expect(page.locator('.react-flow__minimap')).toBeVisible();
  });

  test('should show required blocks checklist', async ({ page }) => {
    await page.waitForSelector('.react-flow', { timeout: 10000 });

    // Look for the "Required Blocks" section
    await expect(page.getByText(/required blocks/i)).toBeVisible();

    // Add a required block (e.g., Input)
    await page.getByRole('button', { name: /input/i }).first().click();

    // Verify the checkmark appears (look for checkCircle icon)
    await expect(page.locator('[data-lucide="check-circle-2"]').first()).toBeVisible();
  });

  test('should zoom controls work', async ({ page }) => {
    await page.waitForSelector('.react-flow', { timeout: 10000 });

    // Add a node
    await page.getByRole('button', { name: /input/i }).first().click();

    // Find zoom in button in controls
    const zoomInButton = page.locator('.react-flow__controls button').first();
    await zoomInButton.click();

    // Just verify no errors occurred
    await expect(page.locator('.react-flow')).toBeVisible();
  });
});
