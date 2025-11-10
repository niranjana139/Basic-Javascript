// session 9

const { test, expect} = require('@playwright/test')
//run in debug mode npx playwright test --debug
//test.describe.configure({mode:'parallel'})//To execute the same testcase 3 times in parallel
//test.describe.configure({mode:'serial'}) //Serial testing blocks the execution of further test cases in the file upon first testcase failure
// session 9
//run in debug mode npx playwright test --debug
test('Pop up Validations', async ({page}) =>{
    await page.goto('https://selenium.qabible.in/index.php');
    const documentLink = page.locator("#alert-modal");
    documentLink.click();
    const modal = page.locator("a[href='javascript-alert.php']");
    await modal.click();
    await page.locator(".btn.btn-warning").click();
    page.on('dialog', dialog => dialog.accept());//accept is an event listener
    await page.locator(".btn.btn-warning").click();
    page.on('dialog', dialog => dialog.dismiss());//dismiss is an eventlistener
    await page.pause();
});
test('Frame Handling', async ({page})=>{
   await page.goto('https://demoqa.com/frames');
    const framePage = page.frameLocator("#frame1");
    console.log(await framePage.locator("#sampleHeading").textContent());
    await page.pause();
});

/*test('Simple Alert Handling', async ({page})=>{
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    page.on('dialog', async (dialog) => {
    console.log('Simple Alert Text:', dialog.message()); // Logs: I am an alert box!
    await dialog.accept(); // Accepts (clicks OK)
  });

  // 👇 Click the button to trigger the simple alert
  await page.locator("//button[@class='btn btn-success']").click();

  // 👇 Optional pause to see what's happening
  await page.pause();
});

test('Confirm Alert Handling', async ({page})=>{
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
     page.on('dialog', async (dialog) => {
 // Logs: I am an alert box!
    await dialog.accept(); // Accepts (clicks OK)
  });

  // 👇 Click the button to trigger the simple alert
  await page.locator("//button[@class='btn btn-warning']").click();
  await console.log(await page.locator("//p[@id='confirm-demo']").textContent())

  
});

test.skip('Prompt Alert Handling', async ({page})=>{//To skip the test case . Mainly used for handling race condition
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    page.on('dialog', async (dialog) => {
 // Logs: I am an alert box!
    await dialog.accept('Hello'); // Accepts (clicks OK)
  });

  // 👇 Click the button to trigger the simple alert
  await page.locator("//button[@class='btn btn-danger']").click();
  await console.log(await page.locator("//p[@id='prompt-demo']").textContent())

  
});*/
test('Mouse Actions', async ({page}) =>{
   // await page.goto('https://www.saucedemo.com');
    // await page.goto('https://google.com');
    // await page.goBack();
    // await page.goForward();
    //await expect(page.locator(".error-message-container.error")).toBeVisible();
    //await page.locator("#login-button").click();
    //await expect(page.locator(".error-message-container.error")).toBeHidden(); 
    
    
    await page.goto("https://selenium.qabible.in/index.php")
    await page.locator("//a[@id='others']").hover();
    await page.waitForTimeout(5000)
});

