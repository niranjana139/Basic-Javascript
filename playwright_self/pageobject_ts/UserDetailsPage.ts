import { Page, Locator } from '@playwright/test';

export class UserDetails {
    page: Page;
    firstName: Locator;
    lastName: Locator;
    postalCode: Locator;
    continue: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstName = page.locator("#first-name");
        this.lastName = page.locator("#last-name");
        this.postalCode = page.locator("#postal-code");
        this.continue = page.locator("#continue");
    }

    async enterDetails(firstname: string, lastname: string, postalcode: string) {
        await this.firstName.fill(firstname);
        await this.lastName.fill(lastname);
        await this.postalCode.fill(postalcode);
    }

    async clickContinue() {
        await this.continue.click();
    }
}
