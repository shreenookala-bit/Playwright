import { test,Page,chromium,Browser } from "@playwright/test";

test('Select checkbox in Webtable',async({page}) =>{
       await page.goto('https://qavbox.github.io/demo/webtable/');
       await page.locator('#table01').locator('tr')
               .filter({hasText:'Bugzilla'})
                 .getByRole('checkbox').click();
                 await page.pause();
     
    await page.locator('#table01').locator('tr')
       .filter({hasText:'Coded UI'})
        .getByRole('button',{name:'Delete'}).click();
  })

  test('Select of city from table',async({page})=>{
    await page.goto('https://qavbox.github.io/demo/webtable/');
    let city=await page.locator('#table02').locator('tr')
   .filter({hasText:'Herrod Chandler'}).locator('td').nth(2).innerText()
    console.log(city);
   
    let salary:string = await page.locator('#table02').locator('tr')
   .filter({hasText:'Tokyo'}).locator('td').nth(5).innerText();
   console.log(salary);
   //await page.pause();
  })

 test('User data from table',async({page})=> {
    await page.goto('https://qavbox.github.io/demo/webtable/');
    let Userdata:String[]=await page.locator('#table02').locator('tr')
             .filter({hasText:'Airi Satou'}).locator('td').allInnerTexts();
      console.log(Userdata.length);
      for(let e of Userdata)
        console.log(e);
 })

 test('Total count of the table',async({page})=>{
     await page.goto('https://qavbox.github.io/demo/webtable/');
     //let data = await page.locator('#table02').locator('tr').allInnerTexts();
     let totaldata=await page.locator('#table02').locator('td').count();
     console.log(totaldata);
     await page.pause();
 })

test('Sale details table',async({page})=>{
     await page.goto('https://qavbox.github.io/demo/webtable/');
    let Saledata = await page.locator('#table02').locator('tr')
           .filter({hasText:'Sales Assistant'}).locator('td').allTextContents();
     let totaldata=await page.locator('#table02').locator('td').count();
     console.log(Saledata);
     console.log(totaldata);
     await page.pause();
 })

 test('Accountant details table',async({page})=>{
     await page.goto('https://qavbox.github.io/demo/webtable/');
    let Accountdata = await page.locator('#table02').locator('tr')
           .filter({hasText:'Accountant'}).locator('td').allTextContents();
     let totaldata=await page.locator('#table02').locator('td').count();
     console.log(Accountdata);
     //console.log(totaldata);
     await page.pause();
 })

 test('Sr Java detail',async({page})=>{
     await page.goto('https://qavbox.github.io/demo/webtable/');
     let Srjava = await page.locator('#table02').locator('tr')
               .filter({hasText:'Senior Javascript Developer'}).locator('td').allInnerTexts();
     console.log(Srjava);    
 })

 test('Integration Specialist',async({page})=>{
 await page.goto('https://qavbox.github.io/demo/webtable/');
 let INSP= await page.locator('#table02').locator('tr')
 .filter({hasText:'Integration Specialist'}).locator('td').allInnerTexts();
 console.log(INSP);
 console.log(INSP.length);

 })

 test('Position of the page',async({page})=>{
 await page.goto('https://qavbox.github.io/demo/webtable/');
 let Role:string[]= await page.locator('#table02').locator('tr').locator('td').allInnerTexts();
 let totalcount= await page.locator('#table02').locator('tr').locator('td').count();
    for(let e of Role)
       console.log(e);
      console.log(totalcount);
       
    

 })