class AddToCartOK {
    constructor(page) {
        this.page = page;
        this.loginText = page.getByRole('link', { name: 'Log in' });
        this.username = page.locator('#loginusername');
        this.password = page.locator('#loginpassword');
        this.loginButton = page.getByRole('button', { name: 'Log in' });
        this.nokiaPhone = page.getByRole('link', { name: 'Nokia lumia 1520' });
        this.addToCartButton = page.getByRole('link', { name: 'Add to cart' });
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
    async clickLoginButton() {
        await this.loginButton.click();
    }
    async clickNokiaPhone() {
        await this.nokiaPhone.click();
    }
    async clickAddToCart() {
        await this.addToCartButton.click();
    }
}
module.exports = { AddToCartOK };