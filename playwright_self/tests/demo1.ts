
let message1 : string ="Hello";
message1="byte"
console.log(message1)
let age1:number=20;
console.log(age1)
let isActive: boolean = false

//Array declaration
let numbersArray: number[]= [1,2,3]
let data : any ="this is sample";

//functions
function add(a:number,b:number) : number
{
    return a+b
}
let result=add(12,15)//parameters should be of number itself here
console.log(result)

let user:{name:string,age:number}={name:"Bob",age:34}//Object definition. Cannot add other attributes to the object in TS

class Cart{
    page: Page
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