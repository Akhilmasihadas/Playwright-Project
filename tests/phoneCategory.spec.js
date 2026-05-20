const { test, expect } = require('@playwright/test');
const { PoManager } = require('../PageObjects/PoManager');

test('Phone Category- Add TO cart', async ({ page }) => {

    const poManager = new PoManager(page);
    const phoneCategory = poManager.getPhoneCategoryPage();

    await phoneCategory.goto();
    await phoneCategory.clickLoginText();
    await phoneCategory.loginUser('akhilmasihadas@gmail.com', 'Akhil@1122');
    await phoneCategory.clickLoginButton();
    await phoneCategory.clickPhoneCategory();
    await phoneCategory.clickNokiaPhone();

    const dialogPromise = page.waitForEvent('dialog');
    await phoneCategory.clickAddToCart();
    const dialog = await dialogPromise;
    console.log(dialog.message());

    expect(dialog.message()).toBe('Product added.');
    await page.waitForTimeout(2000);
    await dialog.accept();

    await phoneCategory.clickCartText();
    await expect(phoneCategory.product).toBeVisible();
    await phoneCategory.clickPlaceOrderButton();

    await phoneCategory.enterName('akhilma');
    await phoneCategory.enterCountry('India');
    await phoneCategory.enterCity('Trivandrum');
    await phoneCategory.enterCard('1234567890');
    await phoneCategory.enterMonth('05');
    await phoneCategory.enterYear('2026');
    await page.waitForTimeout(2000);
    await phoneCategory.clickPurchaseButton();
    await page.waitForTimeout(3000);
    await expect(page.getByText('Thank you for your purchase!')).toBeVisible();
});