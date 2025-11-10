const { test, expect } = require('@playwright/test');

test('Login with valid credentials',async({page})=>{
    await page.goto("https://www.saucedemo.com/v1/")

    const username=page.locator('#user-name')
    await username.fill("standard_user")
    const password=page.locator('#password')
    await password.fill("secret_sauce")
  

    
    const sign_in=page.locator('#login-button')
    await sign_in.click()

    await page.waitForTimeout(5000); // waits 5 seconds before test finishes

    
    await expect(page).toHaveURL("https://www.saucedemo.com/v1/inventory.html")
});