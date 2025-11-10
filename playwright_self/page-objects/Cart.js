class Cart{
    constructor(page){
        this.page = page;
        this.cartItems = page.locator("//div[@class='inventory_item_name']");
        this.checkout = page.locator("#checkout");
    } 
    
    async getChecked(){
         await this.cartItems.waitFor();
           const bool = await this.cartItems.isVisible();
           console.log(bool);
           //await expect(bool).toBeTruthy();
    }

    async onCheckout(){
        await this.checkout.click();
    }
}
module.exports = Cart;