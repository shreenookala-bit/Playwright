import {test,Page,chromium,firefox,Browser} from '@playwright/test';


test('google title test',async({page}) => {
 await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
let title: string = await page.title();
console.log('title');
let pageurl:string = page.url();
console.log('pageurl');
await page.waitForTimeout(5000);
await page.getByRole('textbox',{name:'E-Mail Address'}).fill('lakshmi.nookala@gmail.com');
await page.getByRole('textbox',{name: 'Password'}).fill('12345678');
await page.pause();
await page.getByRole('button',{name:'Login'}).click();
}
)

