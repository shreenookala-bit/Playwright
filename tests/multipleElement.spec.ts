
import{test,Page,chromium,Browser, Locator}from '@playwright/test';

test('Total links on the page',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let allLink:Locator[]= await page.locator('a').all();
    let totalLink= allLink.length;
    console.log('Total link count:',totalLink);

    for (let e of allLink){
        let text = await e.innerText();
        let hrefval = await e.getAttribute('href');
        console.log(text," :",hrefval);
    }

})