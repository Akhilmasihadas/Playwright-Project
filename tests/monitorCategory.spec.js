const { test, expect } = require('@playwright/test');
const { PoManager } = require('../PageObjects/PoManager');

test('Monitor Category- Add TO cart', async ({ page }) => {

    const poManager = new PoManager(page);
    const monitorCategory = poManager.getMonitorCategoryPage();

    await monitorCategory.goto();
    await monitorCategory.clickLoginText();
    await monitorCategory.loginUser('akhilmasihadas@gmail.com', 'Akhil@1122');
    await monitorCategory.clickLoginButton();
    await monitorCategory.clickMonitorCategory();
    await monitorCategory.clickAppleMonitor();

    const dialogPromise = page.waitForEvent('dialog');

    await monitorCategory.clickAddToCart();
    const dialog = await dialogPromise;
    console.log(dialog.message());
    expect(dialog.message()).toBe('Product added.');
    await page.waitForTimeout(2000);
    await dialog.accept();

    await monitorCategory.clickCartText();
    await expect(monitorCategory.product).toBeVisible();
    await monitorCategory.clickPlaceOrderButton();

    await monitorCategory.enterName('akhilma');
    await monitorCategory.enterCountry('India');
    await monitorCategory.enterCity('Trivandrum');
    await monitorCategory.enterCard('1234567890');
    await monitorCategory.enterMonth('05');
    await monitorCategory.enterYear('2026');
    
    await page.waitForTimeout(2000);
    await monitorCategory.clickPurchaseButton();
    await page.waitForTimeout(3000);

    await expect(page.getByText('Thank you for your purchase!')).toBeVisible();
});