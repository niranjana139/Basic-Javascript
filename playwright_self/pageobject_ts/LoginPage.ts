import type { Page, Locator } from '@playwright/test';

export class Login {
  private page: Page;
  private userName: Locator;
  private password: Locator;
  private login: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userName = page.locator('#user-name');
    this.password = page.locator('#password');
    this.login = page.locator("//input[@id='login-button']");
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com');
  }

  async validLogin(username: string, password: string){
    await this.userName.fill(username);
    await this.password.fill(password);
    await this.login.click();
    // await this.page.waitForLoadState('networkidle');
  }
}
