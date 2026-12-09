import { test, expect } from '@playwright/test';

test.describe('Agent Demo', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the beginner level page which contains the Agent Demo
    await page.goto('/learn/beginner');
  });

  test('should display the Agent Demo component', async ({ page }) => {
    // Check if the Agent Demo card is visible
    await expect(page.getByTestId('card-agent-demo')).toBeVisible();

    // Check if the main heading is present
    await expect(page.getByRole('heading', { name: /AI Agent Architecture/i })).toBeVisible();
  });

  test('should display nuclear reactor in center', async ({ page }) => {
    // Check for Main LLM text
    await expect(page.getByText('Main LLM')).toBeVisible();
    await expect(page.getByText('Core Intelligence')).toBeVisible();
  });

  test('should navigate through demo steps', async ({ page }) => {
    // Click the "Next" button
    const nextButton = page.getByTestId('button-next-step');
    await nextButton.click();

    // Verify step counter changes
    await expect(page.getByText('2 /')).toBeVisible();

    // Click "Next" again
    await nextButton.click();
    await expect(page.getByText('3 /')).toBeVisible();
  });

  test('should navigate backwards through demo steps', async ({ page }) => {
    // Go forward first
    const nextButton = page.getByTestId('button-next-step');
    await nextButton.click();
    await nextButton.click();

    // Now go backwards
    const prevButton = page.getByTestId('button-previous-step');
    await prevButton.click();

    // Verify we went back
    await expect(page.getByText('2 /')).toBeVisible();
  });

  test('should reset demo to beginning', async ({ page }) => {
    // Go forward a few steps
    const nextButton = page.getByTestId('button-next-step');
    await nextButton.click();
    await nextButton.click();
    await nextButton.click();

    // Click reset
    const resetButton = page.getByTestId('button-reset-demo');
    await resetButton.click();

    // Verify we're back at step 1
    await expect(page.getByText('1 /')).toBeVisible();
  });

  test('should allow clicking on components directly', async ({ page }) => {
    // Click on a specific component (e.g., Planning)
    const planningComponent = page.getByTestId('button-demo-component-planning');
    await planningComponent.click();

    // Verify the step changed (Planning is step 2)
    await expect(page.getByText('2 /')).toBeVisible();
  });

  test('should display all 8 components in circular layout', async ({ page }) => {
    // Check that all components are visible
    const components = [
      'prompt',
      'planning',
      'reasoning',
      'memory',
      'tools',
      'safety',
      'orchestration',
      'evaluation',
    ];

    for (const component of components) {
      await expect(page.getByTestId(`button-demo-component-${component}`)).toBeVisible();
    }
  });

  test('should show LLM indicators on appropriate components', async ({ page }) => {
    // Planning component should have LLM indicator (Activity icon)
    const planningComponent = page.getByTestId('button-demo-component-planning');
    await expect(planningComponent.locator('.lucide-activity')).toBeVisible();

    // Prompt component should NOT have LLM indicator
    const promptComponent = page.getByTestId('button-demo-component-prompt');
    await expect(promptComponent.locator('.lucide-activity')).toHaveCount(0);
  });
});
