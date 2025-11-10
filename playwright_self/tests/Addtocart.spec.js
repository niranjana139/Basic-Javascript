const test = require('@playwright/test');



test('Page Playwright test', async ({ page }) => {
  
  const email = "sreeja.anil041@gmail.com";
  const userName = page.locator('#user-name');
    const password = page.locator('#password');
    const signIn = page.locator("//input[@id='login-button']");
   const cardTitles = page.locator(".inventory_item_name"); 
    
  await page.goto('https://www.saucedemo.com');
  console.log(await page.title());
  await userName.fill("standard_user");
  await password.fill("secret_sauce");
  await signIn.click();
  await page.waitForLoadState('networkidle');
  await cardTitles.first().waitFor();
  const titles = await cardTitles.allTextContents();
  console.log(titles);
 //await page.pause();
  const products =  page.locator(".inventory_item_label"); 
  const productName = 'Sauce Labs Backpack';
  const count = await products.count();
  console.log(count);
   for(let i=0;i<count;i++)    
   {
    if(await products.nth(i).locator('.inventory_item_name').textContent() === productName)
    {
      console.log(await products.nth(i).locator('.inventory_item_name').textContent())
      await page.locator("#add-to-cart-sauce-labs-backpack").click();
      break;
    }   
   }
 //  await page.pause();
   await page.locator(".shopping_cart_link").click();
   await page.locator("//div[@class='inventory_item_name']").waitFor();
   const isTileTextDisplayed = await page.locator("//div[@class='inventory_item_name']").isVisible();
   await page.locator("//div[@class='inventory_item_name']").isVisible();
   console.log(isTileTextDisplayed);
   test.expect(isTileTextDisplayed).toBeTruthy();
   await page.locator("//button[@id='checkout']").click();
   await page.locator("#first-name").fill("Sreeja");
await page.locator("#last-name").fill("Anil");
await page.locator("#postal-code").fill("680308");
await page.locator("#continue").click();
await page.locator(".summary_info").waitFor();
const itemTotal = await page.locator(".summary_subtotal_label").textContent();
console.log(itemTotal);
test.expect(itemTotal).toContain("Item total: $29.99");
await page.locator("#finish").click();
test.expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");
await page.pause();
});