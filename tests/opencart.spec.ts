import{test,Page,chromium,Browser} from "@playwright/test";

test.use({storageState: 'storagestate.json'});

test('Open cart Home page test', async({page}) =>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.waitForTimeout(10000);

});

test('Open Cart page test', async({page}) => {
    await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart');
    await page.waitForTimeout(10000);
    await page.close();
});