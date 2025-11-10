const { test, expect} = require('@playwright/test')
//Expected failure as it might 
test("Screenshot and visual comparison", async({page})=>{
    await page.goto('https://www.saucedemo.com');
    // await page.goto('https://google.com');
    // await page.goBack();
    // await page.goForward();
    const userName = page.locator('#user-name');
    const password = page.locator('#password');
    const signIn = page.locator("//input[@id='login-button']");

    await userName.fill("standard_user1")
    await password.fill("secret_sauce")
    await signIn.click()
    await page.locator(".error-message-container.error").screenshot({path:'locator_screenshot.png'})
    await page.screenshot({path: 'screenshot.png'})// Took screenshot
    //await expect(page.locator(".error-message-container.error")).toBeHidden(); 
});
