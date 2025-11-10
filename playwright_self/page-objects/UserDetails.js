class UserDetails{
    constructor(page){
        this.page = page;  
        this.firstName = page.locator("#first-name");
        this.lastName = page.locator("#last-name");
        this.postalCode = page.locator("#postal-code");
        this.continue = page.locator("#continue"); 
    }
    async enterDetails(firstname, lastname, postalcode){
        await this.firstName.fill(firstname);
        await this.lastName.fill(lastname);
        await this.postalCode.fill(postalcode);
        
    }
    async clickContinue(){
        await this.continue.click();
    }
}
module.exports = UserDetails;