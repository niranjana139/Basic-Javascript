const { test, expect } = require('@playwright/test');

test('Right click (context click) in Playwright', async ({ page }) => {
  // 1. Navigate to the page
  await page.goto('https://selenium.qabible.in/');

  // 2. Locate the "Home" link by its text
  const homeLink = page.locator('a:text("Home")');

  // 3. Right-click the element
  await homeLink.click({ button: 'right' });

  // 4. Optionally, do something with the context menu (if any)
  console.log('Right-click performed on Home link');
});

test('Hover over Home link in Playwright', async ({ page }) => {
  // 1. Navigate to the page
  await page.goto('https://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');

  // 2. Locate the 'Home' link using text
  const homeLink = page.locator('a:text("Home")');


  // 3. Hover over the link
  await homeLink.hover();

  console.log('Hovered over Home link');
});

test.only('Drag and Drop Test', async ({page})=>{
    await page.goto("https://demoqa.com/droppable");
    const source = await page.locator('div#draggable');
    const target = await page.locator('div#droppable').nth(0);

    // Perform the drag-and-drop action
    await source.dragTo(target);
   // const target=await page.locator('#droppable');
    //await source.dragTo(target);
    const targetText = await target.textContent();
    expect(targetText).toBe('Dropped!');
    await page.waitForTimeout(30000);
});

const { test } = require('@playwright/test');

test('Simulate Ctrl+T with Playwright', async ({ page }) => {
  // Focus the page (optional, depending on context)
  await page.bringToFront();

  // Simulate Ctrl + T
  await page.keyboard.down('Control');
  await page.keyboard.press('T');
  await page.keyboard.up('Control');

  console.log('Ctrl+T simulated');
});
