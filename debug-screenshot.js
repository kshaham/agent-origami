import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Navigate to beginner level
  await page.goto('http://localhost:5000/learn/beginner');

  // Wait for the agent demo to load
  await page.waitForSelector('[data-testid="card-agent-demo"]', { timeout: 10000 });

  // Take a screenshot
  await page.screenshot({ path: 'beginner-level-arrows.png', fullPage: true });

  console.warn('Screenshot saved to beginner-level-arrows.png');

  await browser.close();
})();
