import{test,Page,chromium,Browser} from '@playwright/test'

test('fill with delay page',async({page})=> {

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox',{name:'First Name'}).pressSequentially('Sreelakshmi',{delay:500});
    await page.getByRole('textbox',{name:'Last Name'}).pressSequentially('Nookala',{delay:1000});
    await page.getByPlaceholder('E-Mail').fill('sree.nookala@gmail.com');
    await page.getByPlaceholder('Telephone').fill('2468013590');
    await page.getByPlaceholder('Password',{exact:true}).fill('Lakshmi');
    await page.getByPlaceholder('Password Confirm').fill('Lakshmi');
    await page.getByRole('radio',{name:'Yes'}).click();
    await page.getByRole('checkbox').click();
    await page.waitForTimeout(5000);
    await page.getByRole('button',{name:'Continue'}).click()


});