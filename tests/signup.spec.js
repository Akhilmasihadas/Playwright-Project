const { test, expect } = require('@playwright/test');
const { PoManager } = require('../PageObjects/PoManager');

test('Signup Page Test', async ({ page }) => {

    const poManager = new PoManager(page);
    const signup = poManager.getSignupPage();
    
    await signup.goto();
    await signup.openSignup();

    await signup.signupUser('akhil' + Date.now() + '@gmail.com', 'Akhil@1122');

    page.once('dialog', async dialog => {
        console.log(dialog.message());
        expect(dialog.message()).toBe('Sign up successful.');
        await dialog.accept();
    });
});
//2
test ('Signup Page Close Test', async ({ page }) => {
    const poManager = new PoManager(page);
    const signup = poManager.getSignupPage();

    await signup.goto();
    await signup.openSignup();

    await signup.signupUser('akhil' + Date.now() + '@gmail.com', 'Akhil@1122');

    page.once('dialog', async dialog => {
        console.log(dialog.message());
        expect(dialog.message()).toBe('Sign up successful.');
        await dialog.dismiss();
    });
});