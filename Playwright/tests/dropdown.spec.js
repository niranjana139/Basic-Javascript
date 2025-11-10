const { test, expect } = require('@playwright/test');

test('Handle dropdowns with Playwright', async ({ page }) => {
  // Navigate to the URL
  await page.goto('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');

  const dropdown = page.locator('#dropdowm-menu-1');

  //  Select by index
  //await dropdown.selectOption({ index: 3 });

  // Select by value
  //await dropdown.selectOption({ value: 'python' });

  // Select by visible text (label)
 await dropdown.selectOption({ label: 'C#' });



  const selected = await dropdown.inputValue();
  console.log('Selected value:', selected);
});



test.only('Handle checkbox in Playwright', async ({ page }) => {
  // 1. Navigate to the page
  await page.goto('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');

  // 2. Locate the checkbox by value
  const checkBox = page.locator('input[type="checkbox"][value="option-1"]');

  // 3. Click the checkbox
  await checkBox.click();

  // 4. Check if it is selected and enabled
  const isSelected = await checkBox.isChecked();
  const isEnabled = await checkBox.isEnabled();

  // 5. Log the results
  console.log('Checkbox is selected:', isSelected);
  console.log('Checkbox is enabled:', isEnabled);

  // 6. Optional assertion
  await expect(checkBox).toBeChecked(); // test fails if not selected
});



test('Handle radio button in Playwright', async ({ page }) => {
  // 1. Navigate to the page
  await page.goto('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');

  // 2. Locate the radio button with value="purple"
  const radioButton = page.locator('input[type="radio"][value="purple"]');

  // 3. Click the radio button
  await radioButton.click();

  // 4. Check selection, visibility, and enabled state
  const isSelected = await radioButton.isChecked();
  const isVisible = await radioButton.isVisible();
  const isEnabled = await radioButton.isEnabled();

  // 5. Log the results
  console.log('Radio button is selected:', isSelected);
  console.log('Radio button is visible:', isVisible);
  console.log('Radio button is enabled:', isEnabled);

  // 6. Optional assertion
  await expect(radioButton).toBeChecked();
});
