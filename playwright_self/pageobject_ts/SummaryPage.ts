import { Page, Locator } from '@playwright/test';

export class Summary {
    page: Page;
    summary: Locator;
    total: Locator;
    finish: Locator;
    backHome: Locator;

    constructor(page: Page) {
        this.page = page;
        this.summary = page.locator(".summary_info");
        this.total = page.locator(".summary_subtotal_label");
        this.finish = page.locator("#finish");
        this.backHome = page.locator("#back-to-products");
    }

    async getSummary() {
        await this.summary.waitFor();
        const itemTotal: string | null = await this.total.textContent();
        console.log(itemTotal);
    }

    async clickFinish() {
        await this.finish.click();
    }
}
