const { test, expect } = require('@playwright/test');

test('Simple Form Demo Test', async ({ page }) => {
  // 1. Navigate to the URL
  await page.goto('https://selenium.qabible.in/simple-form-demo.php');

  // 2. Fill the input field
  const msgBox = page.locator('#single-input-field');
  await msgBox.fill('Niranjana');
  //await msgBox.type("Niranjana");
  // 3. Find the button and check visibility + enabled status
  const btn = page.locator('#button-one');

  // 4. Check if button is visible and enabled
  console.log('Button is visible:', await btn.isVisible());
  console.log('Button is enabled:', await btn.isEnabled());

  // Optional: Click the button
  await btn.click();

  // Optional: Check result
  const output = page.locator('#message-one');
  await expect(output).toContainText('Niranjana');
});
