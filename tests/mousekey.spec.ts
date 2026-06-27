import{test,Page,chromium,Browser} from '@playwright/test';

test('mousekey test',async({page})=>{
    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
    await page.getByText('right click me', { exact: true }).click({button: 'right'});
    await page.waitForTimeout(2000);
    await page.getByText('Paste', { exact: true }).click();
    await page.pause();

})

test('menu submenu handle',async({page})=>{
    await page.goto('https://www.spicejet.com/');
    //await page.getByText('Add-Ons',{ exact:true}).hover();
    await page.getByText('Travel Policies',{ exact:true}).hover();
    await page.getByText('Passenger Rights',{ exact:true}).waitFor({state:'visible'});
    await page.getByText('Passenger Rights',{ exact:true}).click();
    await page.pause();
})

test('level 4 menu select',async({page})=>{
     await page.goto('https://www.bigbasket.com/');
     await page.getByText('Shop by', { exact: true }).nth(1).click();
     await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link',{name:'Food Court'}).hover();
     await page.pause();
     await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link',{name:'Cold Beverages'}).hover();
     await page.pause();
     await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link',{name:'Iced Tea'}).click();
     await page.pause();

})