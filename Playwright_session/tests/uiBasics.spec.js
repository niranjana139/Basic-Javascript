import { test, expect } from '@playwright/test';

//Older method of writing a playwrigh test
test('First Playwright Test',async function(){
  
});

//Browser context playwright test
test.only('Browser context playwright test',async({browser})=>
{
  const context = await browser.newContext();
  const page=await context.newPage()
  
  await page.goto('https://www.saucedemo.com');
  await page.locator("#user-name").fill("standarduser");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();
  await page.pause();
  console.log(await page.title());
}
);
//Page context playwright test
test("page context test", async ({ page }) => {
  await page.goto("https://www.google.com/");
  console.log(await page.title());
  await expect(page).toHaveTitle("Google");
  await page.pause();
});