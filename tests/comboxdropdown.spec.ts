import{test,Page,chromium,Browser}from '@playwright/test';

test('Dropdown checklist select',async({page})=>{
    await page.goto('https://orangehrm.com/contact-sales')
    await page.getByRole('combobox',{name:'Country'}).selectOption({label:'Algeria'});
    await page.waitForTimeout(2000);
    await page.getByRole('combobox',{name:'Country'}).selectOption({value:'China'});
    await page.waitForTimeout(2000);
    await page.getByRole('combobox',{name:'Country'}).selectOption({index:20});
    await page.waitForTimeout(2000);

})

test('Multiple dropdown select',async({page})=>{
    await page.goto('https://selenium08.blogspot.com/2019/11/dropdown.html');
    await page.locator('[name ="Month"]').selectOption(["January","May","September","November"]);
    await page.waitForTimeout(3000);
});