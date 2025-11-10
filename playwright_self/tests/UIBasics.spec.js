const test = require('@playwright/test');

// older way of writing tests
test('First Playwright test', async function() {
});

// newer way of writing tests

test.only('Login Verification using Browser Context', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#user-name');
    const password = page.locator('#password');
    const signIn = page.locator("//input[@id='login-button']");
    //page.locator('input#login-button') - CSS Alternate
   const cardTitles = page.locator(".inventory_item_name"); 
   
  await page.goto('https://www.saucedemo.com/v1/index.html');
  console.log(await page.title());
  await userName.type("standarduser");//simulate typing text into an input or textarea field using type
  await password.type("secret_sauce");
  await signIn.click();
  console.log(await page.locator("h3[data-test='error']").textContent());//Returns the text inside an element, including hidden text but excluding child HTML tags.
  //console.log(await page.locator("h3[data-test='error']").inputValue());//Returns the current value property of the input element as a string.
   await test.expect(page.locator("//h3[@data-test='error']")).toContainText("Epic");
   //await userName.fill("");
   await userName.fill("standard_user"); //fill clears the exis ting text and enters new value instantly
   await signIn.click();
  const locator = page.locator('text=Products');
  console.log(await cardTitles.first().textContent());//Extract the text content
  console.log(await cardTitles.nth(1).textContent());
 const allTitles = await cardTitles.allTextContents();
 console.log(allTitles);
await test.expect(cardTitles).toHaveCount(6);
  //await page.pause();
});


test('Page Playwright test', async ({ page }) => {
  await page.goto('https://google.com');
  console.log(await page.title());
  await test.expect(page).toHaveTitle("Google");
});


test('UICOntrols', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://selenium.qabible.in/index.php');
  const documentLink = page.locator("//a[normalize-space()='Input Form']");
 // const [newPage] = await Promise.all([
    //context.waitForEvent(page),
   await documentLink.click(), // Opens a new tab
 // ]);
 await page.locator("//a[normalize-space()='Select Input']").click();
await page.locator("//select[@id='single-input-field']").selectOption("Green");
await page.locator("//a[normalize-space()='Radio Buttons Demo']").click();
await page.locator("//label[@for='inlineRadio1']").click();
await page.locator("//label[@for='inlineRadio24']").click();

 await page.pause();
}); 