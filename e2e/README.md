# End-to-End Tests with Playwright

This directory contains end-to-end tests for the Agent Origami application using [Playwright](https://playwright.dev/).

## Test Files

- **`home.spec.js`** - Tests for the home page and navigation
- **`agent-demo.spec.js`** - Tests for the Agent Demo component (beginner level)
- **`node-graph.spec.js`** - Tests for the Node Graph Builder (intermediate level)

## Running Tests

### Run all tests (headless)

```bash
npm run test:e2e
```

### Run tests in UI mode (interactive)

```bash
npm run test:e2e:ui
```

### Run tests in headed mode (see browser)

```bash
npm run test:e2e:headed
```

### Debug tests

```bash
npm run test:e2e:debug
```

### View test report

```bash
npm run test:e2e:report
```

## Running Specific Tests

### Run a single test file

```bash
npx playwright test e2e/home.spec.js
```

### Run tests matching a pattern

```bash
npx playwright test --grep "Agent Demo"
```

### Run tests in a specific browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Configuration

The Playwright configuration is in `playwright.config.js` at the root of the project.

Key settings:

- **Base URL**: `http://localhost:5000`
- **Browsers**: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
- **Web Server**: Automatically starts dev server before tests
- **Retries**: 2 retries on CI, 0 locally
- **Screenshots**: Captured only on failure
- **Traces**: Captured on first retry

## Writing New Tests

1. Create a new `.spec.js` file in the `e2e/` directory
2. Import test utilities:
   ```javascript
   import { test, expect } from '@playwright/test';
   ```
3. Write your tests using Playwright's API:
   ```javascript
   test('should do something', async ({ page }) => {
     await page.goto('/');
     await expect(page.getByRole('heading')).toBeVisible();
   });
   ```

## Best Practices

- Use `data-testid` attributes for reliable element selection
- Use semantic selectors (roles, labels) when possible
- Group related tests with `test.describe()`
- Use `test.beforeEach()` for common setup
- Keep tests independent and isolated
- Use meaningful test names that describe the behavior

## CI/CD Integration

Tests run automatically in CI with the following settings:

- No parallel execution (sequential)
- 2 retries on failure
- HTML reporter for results

## Debugging

### Visual debugging with UI mode

```bash
npm run test:e2e:ui
```

This opens an interactive UI where you can:

- See test execution in real-time
- Step through tests
- Inspect DOM and console logs
- View screenshots and traces

### Debug specific test

```bash
npx playwright test e2e/home.spec.js --debug
```

### View traces

Traces are automatically captured on first retry. View them with:

```bash
npm run test:e2e:report
```

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)
- [Selectors](https://playwright.dev/docs/selectors)
