import{test,Page,chromium,Browser, expect} from '@playwright/test';

test('assertion on element test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');
    await expect(page.locator('#register-btn')).toBeDisabled({timeout: 5000})
    await expect(page.locator('#firstname')).toBeEmpty();
    await expect(page.locator('#email')).toBeEmpty();
    await expect(page.locator('#firstname')).toBeEditable();
    await expect(page.locator('#email')).toBeEditable();
    await expect(page.locator('#username')).not.toBeEditable();
    await page.locator('#agree').check();
    await expect(page.locator('#agree')).toBeChecked();
    await expect(page.locator('#register-btn')).toBeEnabled();
});