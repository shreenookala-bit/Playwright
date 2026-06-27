import {test,Page,chromium,Browser } from "@playwright/test";

test('checkbox click sequence',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');
    let allcheck= await page.locator('table tr td').getByRole('checkbox').all();
    //await page.locator('#resultTable').locator('tr').filter ({hasText:'Garry.White'}).getByRole('checkbox').check();
    for(let e of allcheck){
     await e.check();
        await page.waitForTimeout(500);
        
    }
    await page.waitForTimeout(500);
    await page.getByRole('button',{name:'Deselect All'}).click();
    await page.pause();
})

test('Total row in the page',async({page})=>{
     await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');
     let alltext = await page.locator('table tr td').allInnerTexts();
     let allcount = await page.locator('table td').count();
     console.log('Length of allcount=', allcount);
     for(let e of alltext)
        console.log(e);
})


