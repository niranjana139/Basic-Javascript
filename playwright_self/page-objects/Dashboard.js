class Dashboard{
    constructor(page){
        this.page = page;
        this.products =  page.locator(".inventory_item_label");
        this.productText = page.locator('.inventory_item_name');
        this.addToCart = page.locator("#add-to-cart-sauce-labs-backpack");
        this.cart = page.locator(".shopping_cart_link");
    }

    async selectProduct(productName){
      await this.productText.first().waitFor();
      const titles = await this.productText.allTextContents();
      console.log(titles);
      const count = await this.products.count();
      console.log(count);
      for(let i=0;i<count;i++)    
      {
      if(await this.products.nth(i).locator('.inventory_item_name').textContent() === productName)
      {
      console.log("inside if");
      console.log(await this.products.nth(i).locator('.inventory_item_name').textContent())
      await this.addToCart.click();
      break;
    }   
   }
 

}


async moveToCart(){
    await this.cart.click();
}
}
module.exports = Dashboard;