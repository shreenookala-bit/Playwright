import{test,Page,chromium,Browser} from '@playwright/test';
test('keyboard tab test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let Firstname=  page.getByRole('textbox',{name: 'First Name'});
    await Firstname.fill('Sreelakshmi');

    await Firstname.press('Tab');
    await page.keyboard.type('Nookala'); //LN

    await page.keyboard.press('Tab');
    await page.keyboard.type('nookala@gmail.com'); //Email id 
    await page.keyboard.press('Tab');
    await page.keyboard.type('8877665544'); //Telephone number
    await page.keyboard.press('Tab');
    await page.keyboard.type('Test@123'); //Password
    await page.keyboard.press('Tab');
    await page.keyboard.type('Test@123'); // confirmed Password
    await page.keyboard.press('Tab');
    await page.waitForTimeout(1000);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Enter');
    await page.pause();

})

test('Enter keyboard',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=common/home');
    let searchbox= page.getByRole('textbox',{name:'Search'});
    await searchbox.fill('macbook');
    await searchbox.press('Enter');
    await page.pause();

})

test('login keyboard enter',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let Email= page.getByRole('textbox',{name:'E-Mail Address'});
    await Email.fill('nookala@gmail.com');
    await Email.press('Tab');
    await page.keyboard.type('Test@123');
    await page.pause();
    await page.keyboard.press('Enter');
    await page.pause();
})