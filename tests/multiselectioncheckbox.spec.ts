import {test,Page,chromium,Browser } from "@playwright/test";

test('Multiselection test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
    while(true){
    let Alluserscheck = await page.locator('#dataTable tr').filter({hasText:'jane_smith'}).first().locator('input[type="checkbox"]').all();
    if(Alluserscheck.length>0){
        for(let e of Alluserscheck){
            await e.check();
        }
    }
    let nextEle = page.getByRole('button', { name: '›' });
       let isuserdisabled= await nextEle.isDisabled();
       if(isuserdisabled){
         console.log('Pagination is over');
         break;
       }
       await page.waitForTimeout(1000);
       await nextEle.click();
    }
    await page.pause();
})


test('webtable pagination multiselect',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
    while(true){
        let Alluser= await page.locator('#dataTable tr').filter({hasText:'john_doe'}).locator('input[type="checkbox"]').all();
        if(Alluser.length>0){
        for(let e of Alluser){
           await e.check();
        }
    }

        let nextEle= page.getByRole('button', { name: '›' });
        let isDisabled= await nextEle.isDisabled();
        if(isDisabled){
        console.log('Pagination is done');
        break;
}
await page.waitForTimeout(1000)
await nextEle.click(); 

}
    await page.pause();

});