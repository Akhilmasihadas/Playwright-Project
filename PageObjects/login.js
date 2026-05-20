class Login{
    constructor(page){
        this.page=page
        this.loginText=page.getByRole('link', { name: 'Log in' })
        this.username= page.locator('#loginusername')
        this.password= page.locator('#loginpassword')
        this.loginButton=page.getByRole('button', { name: 'Log in' })
        this.logoutText = page.getByRole('link', { name: 'Log out' });
        this.welcomeText = page.getByRole('link', { name: 'Welcome akhilmasihadas@gmail.com'});
    }
    async goto() {
        await this.page.goto('https://www.demoblaze.com/index.html');
    }
    async clickLoginText() {
        await this.loginText.click();
    }
    async loginUser(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
    }
    async loginInvalidPassword(username1, password1) {
        await this.username.fill(username1);
        await this.password.fill(password1);   
    }
    async loginInvalidUsername(username2, password2) {
        await this.username.fill(username2);
        await this.password.fill(password2);  
    }
    async loginInvalidUsernameandPassword(username3, password3) {
        await this.username.fill(username3);
        await this.password.fill(password3);  
    }
    async clickLoginButton() {
        await this.loginButton.click();
    }
    async clickLogOutText() {
        await this.logoutText.click();
    }
}
module.exports = { Login };