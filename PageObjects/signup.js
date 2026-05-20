class Signup{
    constructor(page){
        this.page=page
        this.signUpText=page.getByRole('link', { name: 'Sign up' })
        this.username=page.getByLabel('Username:')
        this.password=page.getByLabel('Password:')
        this.signUpButton=page.getByRole('button', { name: 'Sign up' })
    }
    async goto() {
        await this.page.goto('https://www.demoblaze.com/index.html');
    }
    async openSignup() {
        await this.signUpText.click();
    }
    async signupUser(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signUpButton.click();
    }
}
module.exports = { Signup };