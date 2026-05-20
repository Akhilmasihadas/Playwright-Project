const { test, expect } = require('@playwright/test');
const { PoManager } = require('../PageObjects/PoManager');

test.only('Login Page Using valid credentials-3 ', async ({ page }) => {

    const poManager = new PoManager(page);
    const login = poManager.getLoginPage();
    
    await login.goto();
    await login.clickLoginText();
    await login.loginUser('akhilmasihadas@gmail.com', 'Akhil@1122');
    await login.clickLoginButton();
    await expect(login.logoutText).toBeVisible();
    await expect(login.welcomeText).toContainText('Welcome');
});
// 2nd 
test ('Login Page Using Valid username and Invalid Password Login'-5, async ({ page }) => {

    const poManager = new PoManager(page);
    const login = poManager.getLoginPage();

    await login.goto();
    await login.clickLoginText();
    await login.loginInvalidPassword('akhilmasihadas@gmail.com', 'Akhil@00000');
    const dialogPromise = page.waitForEvent('dialog');
    await login.clickLoginButton();
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('Wrong password.');
    await page.waitForTimeout(4000);
    await dialog.accept();
});

// 3rd
test('Login Page Using Invalid Username Login and valid Password-4', async ({ page }) => {

    const poManager = new PoManager(page);
    const login = poManager.getLoginPage();

    await login.goto();
    await login.clickLoginText();
    await login.loginInvalidUsername('1111akhilmasihadas@gmail.com', 'Akhil@1122');
    const dialogPromise = page.waitForEvent('dialog');
    await login.clickLoginButton();
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('User does not exist.');
    await page.waitForTimeout(4000);
    await dialog.accept();
});

// 4th
test('Login Page Using Invalid Username Login and invalid Password-6', async ({ page }) => {

    const poManager = new PoManager(page);
    const login = poManager.getLoginPage();

    await login.goto();
    await login.clickLoginText();
    await login.loginInvalidUsernameandPassword('1111akhilmasihadas@gmail.com', '111Akhil@1122');
    const dialogPromise = page.waitForEvent('dialog');
    await login.clickLoginButton();
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('User does not exist.');
    await page.waitForTimeout(4000);
    await dialog.accept();
});
//5th
test.only ('Login Page Using valid Username and valid Password then Logout-10 ', async ({ page }) => {

    const poManager = new PoManager(page);
    const login = poManager.getLoginPage();

    await login.goto();
    await login.clickLoginText();
    await login.loginUser('akhilmasihadas@gmail.com', 'Akhil@1122');

    await login.clickLoginButton();
    await expect(login.logoutText).toBeVisible();
    await expect(login.welcomeText).toContainText('Welcome');
    await login.clickLogOutText();
});