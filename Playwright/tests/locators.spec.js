test('Page Context Playwright test', async ({ page }) => {
  await page.goto("https://selenium.qabible.in/simple-form-demo.php");

  // Existing locators (just cleaned up)
  await page.locator(".cardbody a").first();
  await page.locator(".cardbody a").nth(1);
  await page.locator(".cardbody a").last();
  
  const button = await page.locator('button.submit');
  const link = await page.locator('text=More information');
  const element = await page.locator('//button[contains(text(), "Submit")]');


  const messageInput = page.getByLabel('Message');  
  await messageInput.fill('Hello from Playwright');


  const submitButton = page.getByRole('button', { name: /show message/i });
  await submitButton.click();
});
