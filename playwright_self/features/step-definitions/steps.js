const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const Login = require('../../page-objects/Login');
const Dashboard = require('../../page-objects/Dashboard');
const Cart = require('../../page-objects/Cart');
const UserDetails = require('../../page-objects/UserDetails');
const Summary = require('../../page-objects/Summary');

Given('User is on the login page', async function () {
  this.login = new Login(this.page);
  await this.login.goto();
});

When('User logs in with valid credentials', async function () {
  await this.login.validLogin('standard_user', 'secret_sauce');
  this.dashboard = new Dashboard(this.page);
});

When('User selects a product and moves to cart', async function () {
  await this.dashboard.selectProduct('Sauce Labs Backpack');
  await this.dashboard.moveToCart();

  this.cart = new Cart(this.page);
  await this.cart.getChecked();
  await this.cart.onCheckout();
});

When('User proceeds to checkout with personal details', async function () {
  this.userDetails = new UserDetails(this.page);
  await this.userDetails.enterDetails('Sreeja', 'Anil', '680308');
  await this.userDetails.clickContinue();
});

Then('User should see the order confirmation message', async function () {
  this.summary = new Summary(this.page);
  await this.summary.getSummary();
  await this.summary.clickFinish();

  await expect(this.page.locator('.complete-header')).toHaveText('Thank you for your order!');
});

When('User logs in with invalid credentials {string} and {string}', async function (username, password) {
  await this.login.validLogin(username, password);
});



Then('Verify Error with text {string} is displayed', { timeout: 10000 },async function (expectedText) {
  await expect(this.page.locator("h3[data-test='error']")).toContainText(expectedText);
});
