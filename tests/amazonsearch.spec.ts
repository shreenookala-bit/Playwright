import{test,Page,chromium,Browser} from "@playwright/test"

test('Amazon search page',async({page})=>{
     await page.goto('https://www.amazon.in/');
     await page.getByRole('searchbox',{name:'Search Amazon.in'}).fill('samsung');
     await page.locator('div.s-suggestion span').filter({hasText:'m17 5g'}).click();
     await page.pause();
})

test('Search TV',async({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.getByRole('searchbox',{name:'Search Amazon.in'}).fill('samsung tv');
    await page.locator('div.s-suggestion span').filter({hasText:'43 + inch'}).click();
    //await page.getByRole('button',{name:'samsung tv 32 inch+,exact:true'}).click();
    await page.pause();
})

test('google search',async({page})=>{
     await page.goto('https://www.google.com/');
     await page.getByRole('combobox',{name:'Search'}).fill('Naveen automationlab');
     await page.locator('div.wM6W7d span').filter({hasText:'youtube'}).click();
     await page.pause();

})

test('Flipkart search',async({page})=>{
      await page.goto('https://www.flipkart.com/');
      await page.getByRole('textbox',{name:'Search'}).fill('samsung ');
      await page.locator('div.wT2Zoz span').filter({hasText:'fridge double door'}).click();
      await page.pause();
})
