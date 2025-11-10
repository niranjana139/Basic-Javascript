const {test ,expect}= require('@playwright/test');
const Login = require('../page-objects/Login');
const Dashboard = require('../page-objects/Dashboard');
const Cart = require('../page-objects/Cart');
const UserDetails = require('../page-objects/UserDetails');
const Summary = require('../page-objects/Summary');
//const dataSet=JSON.parse(JSON.stringify(require("../utils/credentialsTestData.json")));//Parse the JSON to js ; JSON -> String -> js
//for(const data of dataSet){
  test('Page Playwright Login test', async ({ page }) => {
  
  const username = "standard_user";
  const password = "secret_sauce";
  const productName = 'Sauce Labs Backpack';
    
  const login =new Login(page);
  login.goto();
  login.validLogin(username, password);

  const dashboard = new Dashboard(page);
  await dashboard.selectProduct(productName);
  await dashboard.moveToCart(); 

  const cart = new Cart(page)
  await cart.getChecked();
  await cart.onCheckout();
   
  const userDetails = new UserDetails(page);
  await userDetails.enterDetails("Sreeja","Anil","680308"); 
  await userDetails.clickContinue();

  const summary = new Summary(page);
  await summary.getSummary();
  await summary.clickFinish();

await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");
await page.pause();
});
//}