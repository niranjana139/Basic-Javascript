const {test ,expect}= require('@playwright/test');
const Login = require('../page-objects/Login');
const Dashboard = require('../page-objects/Dashboard');
const Cart = require('../page-objects/Cart');
const UserDetails = require('../page-objects/UserDetails');
const Summary = require('../page-objects/Summary');
const dataSet=JSON.parse(JSON.stringify(require("../utils/parameterizedcredentialsTestData.json")));//Parse the JSON to js ; JSON -> String -> js
for(const data of dataSet){
  test(`Page Playwright test for ${data.username} ${data.password}`, async ({ page }) => {
  const login =new Login(page);
  login.goto();
 // console.log(data.username)
 // console.log(data.password)
  login.validLogin(data.username, data.password);
  await expect(page).toHaveURL('https://www.saucedemo.com');
  
  await page.waitForTimeout(10000); 
  //const result=await login.verifyerrorbutton(page)
  //expect(result).toBe(true)
//await page.pause();
});
}