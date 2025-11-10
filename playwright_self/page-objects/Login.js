class Login{
    constructor(page){
        this.page = page;
        this.userName = page.locator('#user-name');
        this.password = page.locator('#password');
        this.login = page.locator("//input[@id='login-button']");
       
       
    }

    async goto(){
        await this.page.goto('https://www.saucedemo.com');
    }

   async validLogin(username, password){
        await this.userName.fill(username);
        await this.password.fill(password);
        //await this.page.pause();
        await this.login.click();
       // await this.page.waitForLoadState('networkidle');
    }

    async verifyerrorbutton(page){
        const element = await page.locator("//button[@class='error-button']")
        return await element.isVisible()
    }
}
module.exports = Login;