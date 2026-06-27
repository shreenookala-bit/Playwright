import{test,Page}from '@playwright/test';
test('pseduo element test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register')
    let content=await page.evaluate(()=>{
        return window.getComputedStyle(document.querySelector('label[for="input-firstname"]')!,'::before').getPropertyValue('content');
    });
    console.log(content);

    await page.pause();
})


//window.getComputedStyle(document.querySelector('label[for="input-firstname"]'),'::before').getPropertyValue('context');
//window.getComputedStyle(document.querySelector('label[for="input-firstname"]'),'::before').getPropertyValue('color');