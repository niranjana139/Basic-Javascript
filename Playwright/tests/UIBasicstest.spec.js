const {test, expect}=require('@playwright/test')//Import annotation from jar
//Basic  
test('Browser Context Playwright Test', async ({browser})=>
{  
    //Browser is launched
    const context=await browser.newContext();
    //Get the new page created
    const page = await context.newPage();
    await page.goto("https://selenium.qabible.in/");
});

test.only('Page Context Playwright test', async ({page})=>
{
    await page.goto("https://selenium.qabible.in/");
    console.log(await page.title());//Returns page title
    await expect(page).toHaveTitle("Obsqura Testing"); 
});

