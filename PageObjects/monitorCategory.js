class MonitorCategory {
    constructor(page) {
        this.page = page;
        this.loginText = page.getByRole('link', { name: 'Log in' });
        this.username = page.locator('#loginusername');
        this.password = page.locator('#loginpassword');
        this.loginButton = page.getByRole('button', { name: 'Log in' });
        this.monitorCategory = page.getByRole('link', { name: 'Monitors' });
        this.appleMonitor = page.getByRole('link', { name: 'Apple monitor 24' });
        this.addToCartButton = page.getByRole('link', { name: 'Add to cart' });
        this.cartText = page.getByRole('link', { name: 'Cart', exact: true });
        this.product = page.getByText('Apple monitor 24', { exact: true }).first();
        this.placeOrderButton =  page.getByRole('button', { name: 'Place Order' })

        this.nameField = page.getByRole('textbox', { name: 'Name:' })
        this.countryField = page.getByRole('textbox', { name: 'Country:' })
        this.cityField = page.getByRole('textbox', { name: 'City:' })
        this.creditCardField = page.getByRole('textbox', { name: 'Credit Card:' })
        this.monthField = page.getByRole('textbox', { name: 'Month:' })
        this.yearField = page.getByRole('textbox', { name: 'Year:' })
        this.purchaseButton = page.getByRole('button', { name: 'Purchase' })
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
    async clickMonitorCategory() {
        await this.monitorCategory.click();
    }
    async clickAppleMonitor() {
        await this.appleMonitor.click();
    }
    async clickAddToCart() {
        await this.addToCartButton.click();
    }
    async clickCartText() {
        await this.cartText.click();
    }
    async clickPlaceOrderButton() {
        await this.placeOrderButton.click();
    }
    async enterName(name) {
        await this.nameField.fill(name);
    }
    async enterCountry(country) {
        await this.countryField.fill(country);
    }
    async enterCity(city) {
        await this.cityField.fill(city);
    }
    async enterCard(card) {
        await this.creditCardField.fill(card);
    }
    async enterMonth(month) {
        await this.monthField.fill(month);
    }
    async enterYear(year) {
        await this.yearField.fill(year);
    }
    async clickPurchaseButton() {
        await this.purchaseButton.click();
    }
}
module.exports = { MonitorCategory };