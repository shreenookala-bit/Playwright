 import{test,Page,chromium,Browser}from '@playwright/test';

 test('webtable pagination test',async({page})=>{
     await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html')

     while(true){
         let isUserpresent= await page.getByRole('cell',{name:'jane_smith'}).first().isVisible();
         await page.pause();
         if(isUserpresent){
             await page.locator('#dataTable tr').filter({hasText:'jane_smith'}).first().locator('input[type="checkbox"]').check();
             break;
         }
         else {
            let nextEle = page.getByRole('button', { name: '›' });
            await nextEle.click();


         }
     }
     await page.pause();
 })

test('webtable pagination',async({page})=> {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
    while(true){
        let isUserpresent= await page.getByRole('cell',{name: 'naveen'}).first().isVisible();
        if(isUserpresent){
        await page.locator('#dataTable tr').filter({hasText:'naveen'}).first().locator('input[type="checkbox"]').check();
        break;
    }

else{

        let nextEle = page.getByRole('button', { name: '›' });
        await page.waitForTimeout(500);
        await nextEle.click();
        let isDisabled= await nextEle.isDisabled();
        if(isDisabled){
            console.log('Pagination is Over');
            break;
        }
    }

}
await page.pause();
});

test('webtable pagination multiselect',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
    while(true){
    let isuserpresent =await page.getByRole('cell',{name: 'john_doe'}).first().isVisible();
    if(isuserpresent){
        await page.locator('#dataTable tr').filter({hasText:'john_doe'}).first().locator('input[type="checkbox"]').check();
        break;
    }
    else{
        let nextEle= page.getByRole('button',{name:'>'});
        await page.waitForTimeout(500);
        await nextEle.click();
        let isDisabled= await nextEle.isDisabled();
        console.log('Pagination is done');
    }
    }
    await page.pause();

});