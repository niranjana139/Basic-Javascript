const { test, expect } = require('@playwright/test');

test('Handle popup window in Playwright', async ({ page, context }) => {
  // 1. Navigate to the page
  // Navigate to the main page
    await page.goto('https://demo.guru99.com/popup.php');

    // Wait for the popup window
    const popupPromise = context.waitForEvent('page'); // Set up listener
    await page.click('text=Click Here'); // Triggers the popup
    const popup = await popupPromise; // Get the popup page

    // Wait for popup to load
    await popup.waitForLoadState();

    // Fill the form inside the popup
    await popup.fill('input[name="emailid"]', 'abc@gmail.com');
    await popup.click('input[name="btnLogin"]');

    // Optional: Close the popup
    await popup.close();

  

});