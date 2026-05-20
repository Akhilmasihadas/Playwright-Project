const { test, expect } = require('@playwright/test');
const { PoManager } = require('../PageObjects/PoManager');

test('Add TO cart ok', async ({ page }) => {

    const poManager = new PoManager(page);
    const addToCartOK = poManager.getAddToCartPage();
    
    await addToCartOK.goto();
    await addToCartOK.clickLoginText();
    await addToCartOK.loginUser('akhilmasihadas@gmail.com', 'Akhil@1122');
    await addToCartOK.clickLoginButton();
    await addToCartOK.clickNokiaPhone();

    const dialogPromise = page.waitForEvent('dialog');
    await addToCartOK.clickAddToCart();
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('Product added.');
    await page.waitForTimeout(3000);
    await dialog.accept();
});