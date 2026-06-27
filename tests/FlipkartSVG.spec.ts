import{test,Page,chromium,Browser, Locator} from'@playwright/test';

test('SVG Flipkart test',async({page})=>{
    await page.goto('https://www.flipkart.com/');
    await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('Macbook Pro');
    //await page.getByRole('button',{name:'Search for Products, Brands and More'})
  //.locator('svg[fill="none"]').click();
  await page.getByRole('button',{name:'Search for Products, Brands and More'}).locator("//*[local-name()='svg']").click();
  await page.pause();
});

test('SVG test Graph',async({page})=>{
    await page.goto('https://petdiseasealerts.org/forecast-map');
    await page.waitForTimeout(3000);
   // await page.frameLocator('//iframe[contains(@id,"map-instance")]') // Xpath selector
    let Frame= page.frameLocator('iframe[id*="map-instance"]'); //CSS selector
    let Allregions:Locator[]= await Frame.locator('g.region').all();
    console.log('Total number of regions:', Allregions.length);
    for(let reg of Allregions){
        let box=await reg.boundingBox();
         let CenterX= box!.x+ box!.width/2;
         let CenterY = box!.y+ box!.height/2;
         await page.mouse.move(CenterX,CenterY);
       let StateName= await reg.getAttribute('id');
       console.log(StateName);
       await page.waitForTimeout(100);
    }
    await page.pause();
});

//svg#map-svg g#regions g.region - css selector
//*[local-name()='svg' and @id='map-svg'] //*[local-name()='g' and @id='regions'] //*[local-name()='g' and @class='region']
//*[local-name()='g' and @class='region']


test('SVG Graph test',async({page})=>{
    await page.goto('https://petdiseasealerts.org/forecast-map');
    await page.waitForTimeout(2000);
    let Frame=await page.frameLocator('iframe[id*="map-instance"]');
    let Allframe:Locator[] = await Frame.locator('g.region').all();
    console.log('Total no of Frame:', Allframe.length);
    for(let re of Allframe){
        let box=await re.boundingBox();
        let CenterX=box!.x + box!.width/2;
        let CenterY=box!.y+box!.height/2;
        await page.mouse.move(CenterX,CenterY);
        let States = await re.getAttribute('id');
        console.log(States)
        await page.waitForTimeout(100);
    }
    await page.pause();
});