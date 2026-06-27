import{test,Page,chromium,Browser} from '@playwright/test';
test('allcheck',async({page})=>{
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');
    await page.locator('#justAnInputBox').click();
    const index=0;
    for(let index=0; index<15; index++){
        let ch= await page.locator('.comboTreeItemTitle').nth(index).all();
        for(let e of ch)
            await e.click();
    }
   await page.pause();
})

test('checkbox select',async({page})=>{
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');
    await page.locator('#justAnInputBox1').click();
    const index=15;
    for(let index=15; index<30 ;index++){
      let choice = await page.locator('span.comboTreeItemTitle').nth(index).all();
      for(let e of choice)
        await e.click();
    }
    await page.pause();
});

test('checkbox1 select',async({page})=>{
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');
    await page.locator('#justAnotherInputBox').click();
    const index=31;
    for(let index=31;index<45;index++){
    let ch= await page.locator('span.comboTreeItemTitle').nth(index).all();
    for(let e of ch)
        await e.click();
    }
    await page.pause();
});