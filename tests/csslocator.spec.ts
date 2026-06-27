import{test,Page,chromium,Browser}from '@playwright/test';

test('css test',async({page})=> {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.locator("#input-firstname").fill('Sreelakshmi');
    await page.locator("input[placeholder='Last Name']").fill('Nookala');
    await page.waitForTimeout(5000);

})