const { test } = require('@playwright/test');

test('Navigate back, forward, and refresh', async ({ page }) => {
  // Navigate to Amazon
  await page.goto('https://www.amazon.in/');

  // Navigate back (go back in browser history)
  await page.goBack();

  // Navigate forward (go forward in browser history)
  await page.goForward();

  // Refresh the page
  await page.reload();
});
