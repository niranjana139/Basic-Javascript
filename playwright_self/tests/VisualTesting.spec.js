const { test, expect} = require('@playwright/test')

//Perform visual testing. Expected pic & actual differ
test.only("visual", async({page})=>{
    //await page.goto("https://www.rediff.com/")
    await page.goto("https://www.google.com/")
    expect(await page.screenshot()) .toMatchSnapshot('landing.png')
});