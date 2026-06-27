import{test,Page,chromium,Browser, expect}from '@playwright/test';

test('assertion of element attribute',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');
    await expect(page.locator('#firstname')).toHaveAttribute('type','text');
    await expect(page.locator('#firstname')).toHaveAttribute('placeholder','Enter first name');
    await expect(page.locator('#username')).toHaveAttribute('readonly','');
    await expect(page.locator('[data-test = "firstname"]')).toHaveId('firstname');
})