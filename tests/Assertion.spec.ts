import{test,Page,chromium,Browser, expect} from '@playwright/test';

test('Assertion test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    expect(page.url()).toContain('account/register');
    let header= page.getByRole('heading',{name: 'Register Account'});
     await expect(header).toBeVisible();
     //await page.pause();
     await expect(header).toHaveText('Register Account');
     await expect(page.locator('aside#column-right a')).toHaveCount(13);

     await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');
     await expect.soft(page.getByTestId('country-select').locator('option')).toHaveCount(6);
     await page.getByTestId('country-select').selectOption('United Kingdom');
     await expect.soft(page.getByTestId('country-select')).toHaveValue('uk');
});

test('assertion on elements test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    expect(page.url()).toContain('account/register');
    let header = page.getByRole('heading',{name:'Register Account'});
    await expect(header).toBeVisible();
    await expect.soft(header).toHaveText('Register Account1111');
    console.log('Hello Automation.....');
    await expect.soft(page.locator('aside#column-right a')).toHaveCount(20);
    await page.locator('#input-firstname').fill('Sreelakshmi');
    await expect(page.locator('#input-firstname')).toHaveValue('Sreelakshmi');
    await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');
    await expect(page.getByTestId('country-select').locator('option')).toHaveCount(6);
    await page.getByTestId('country-select').selectOption('India');
    await expect.soft(page.getByTestId('country-select')).toHaveValue('in');
})