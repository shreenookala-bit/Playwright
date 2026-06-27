
import {test, Page,chromium, firefox, Browser} from '@playwright/test';

test('register page test', async({page}) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox',{name: 'First Name'}).fill('Sreelakshmi');
    await page.getByRole('textbox',{name: 'Last Name'}).fill('Nookala');
    await page.getByRole('textbox',{name: 'E-Mail'}).fill('lakshmi@gmail.com');
    await page.getByRole('textbox',{name: 'Telephone'}).fill('7788990011');
    await page.getByRole('textbox',{name: '* Password',exact:true}).click()
    await page.getByRole('textbox',{name:'* Password',exact:true}).fill('123456');
    await page.getByRole('textbox',{name: 'Password Confirm'}).click();
    await page.getByRole('textbox',{name: 'Password Confirm'}).fill('123456');
    await page.waitForTimeout(3000);
    await page.getByRole('radio',{name:'Yes'}).click();
    await page.getByRole('radio',{name:'No'}).click();
    await page.waitForTimeout(5000);
    await page.getByRole('checkbox').click();
    await page.getByRole('button',{name: 'Continue'}).click();
    await page.pause();


}
)