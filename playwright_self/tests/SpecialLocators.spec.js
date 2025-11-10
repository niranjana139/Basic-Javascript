const { test, expect} = require('@playwright/test')
//section 8 run using npx playwright test --ui
test.only('Playwright special locators', async ({ page }) => {
  await page.goto('https://selenium.qabible.in/index.php');
  await page.locator("//a[normalize-space()='Input Form']").click();
  await page.locator("//a[normalize-space()='Checkbox Demo']").click();
  await page.goto('https://selenium.qabible.in/check-box-demo.php')
  await page.getByLabel('Click on this check box').check();
  await page.locator("//a[normalize-space()='Radio Buttons Demo']").click();
  await page.getByLabel("45 to 60").check();
  await page.locator("//a[normalize-space()='Select Input']").click();
  await page.getByLabel("Select Color").selectOption("Green");
  await page.locator("a[href='form-submit.php']").click();
  await page.getByLabel("First name").fill("Sreeja");
  await page.getByLabel("Last name").fill("Anil");
  await page.locator("//a[normalize-space()='Simple Form Demo']").click();
  await page.goto('https://selenium.qabible.in/simple-form-demo.php')
  await page.getByPlaceholder('Message').fill("Hello");
  await page.getByRole('button', { name: 'Show Message' }).click();
  await expect(page.getByText('Your Message : Hello')).toHaveText("Your Message : Hello")
  //await page.pause()
});