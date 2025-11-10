import { Locator, Page, expect } from '@playwright/test';

export class Cart {
    page: Page;
    cartItems: Locator;
    checkout: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartItems = page.locator("//div[@class='inventory_item_name']");
        this.checkout = page.locator("#checkout");
    }

    async getChecked() {
        await this.cartItems.waitFor();
        const isVisible: boolean = await this.cartItems.isVisible();
        console.log(isVisible);
        // Uncomment the line below if you want assertion here
        // expect(isVisible).toBeTruthy();
    }

    async onCheckout() {
        await this.checkout.click();
    }
}
