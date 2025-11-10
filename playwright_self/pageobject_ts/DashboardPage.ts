import { Page, Locator } from '@playwright/test';

export class Dashboard {
    page: Page;
    products: Locator;
    productText: Locator;
    addToCart: Locator;
    cart: Locator;

    constructor(page: Page) {
        this.page = page;
        this.products = page.locator(".inventory_item_label");
        this.productText = page.locator(".inventory_item_name");
        this.addToCart = page.locator("#add-to-cart-sauce-labs-backpack");
        this.cart = page.locator(".shopping_cart_link");
    }

    async selectProduct(productName: string){
        await this.productText.first().waitFor();
        const titles: string[] = await this.productText.allTextContents();
        console.log(titles);

        const count: number = await this.products.count();
        console.log(count);

        for (let i = 0; i < count; i++) {
            const item = this.products.nth(i).locator(".inventory_item_name");
            const name = await item.textContent();

            if (name === productName) {
                console.log("inside if");
                console.log(name);
                await this.addToCart.click(); // ⚠️ Static selector — applies only to "Sauce Labs Backpack"
                break;
            }
        }
    }

    async moveToCart(){
        await this.cart.click();
    }
}
