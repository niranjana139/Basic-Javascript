import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

import { Login } from '../pageobject_ts/LoginPage';
import { Dashboard } from '../pageobject_ts/DashboardPage';
import { Cart } from '../pageobject_ts/CartPage';
import { UserDetails } from '../pageobject_ts/UserDetailsPage';
import { Summary } from '../pageobject_ts/SummaryPage';


test('Page Playwright test', async ({ page }: { page: Page }) => {

  const username: string = "standard_user";
  const password: string = "secret_sauce";
  const productName: string = 'Sauce Labs Backpack';

  const login = new Login(page);
  await login.goto();
  await login.validLogin(username, password);

  const dashboard = new Dashboard(page);
  await dashboard.selectProduct(productName);
  await dashboard.moveToCart();

  const cart = new Cart(page);
  await cart.getChecked();
  await cart.onCheckout();

  const userDetails = new UserDetails(page);
  await userDetails.enterDetails("Sreeja", "Anil", "680308");
  await userDetails.clickContinue();

  const summary = new Summary(page);
  await summary.getSummary();
  await summary.clickFinish();

  await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");

  await page.pause(); // Optional: for debugging
});
