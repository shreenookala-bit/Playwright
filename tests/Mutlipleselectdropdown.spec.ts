import{test,Page,chromium,Browser}from '@playwright/test';

test('Multiple select option',async({page})=>{
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');
    await page.locator('#justAnInputBox').click();
    const index=0;
    for (let index = 0; index < 15; index++) {
    //const text = await page.locator('span.comboTreeItemTitle').nth(index).all();
    let ch = await page.locator('span.comboTreeItemTitle').nth(index).all();
    for(let e of ch)
      await e.click();       
}
    await page.pause();
    
});

test('select few checkbox',async({page})=>{
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');
    await page.locator('#justAnInputBox').click();
    //await page.locator('span.comboTreeItemTitle').filter({hasText:'choice 6'}).first().click();
    selectchoice(page,['choice 2','choice 5','choice 6 2 3','choice 7']);
    await page.pause();
});

async function selectchoice(page:Page,choice:string[]): Promise<void>{
    for(let ch of choice){
      await page.locator('span.comboTreeItemTitle').filter({hasText:`${ch}`}).first().click();  
      
    }
}


test('jquery multichoice',async({page})=>{
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');
    await page.locator('#justAnInputBox').click();
    await page.locator('.comboTreeItemTitle').filter({hasText:'choice 2'}).first().click();
    selectchoice(page,['choice 1','choice 3','choice 5','choice 6 2 2','choice 6 2 3']);
    await page.pause();
})

async function multichoice(page:Page,choice:string[]):Promise<void>{
    for(let c of choice){
        await page.locator('.comboTreeItemTitle').filter({hasText:`${c}`}).first().click();

    }

}

test('allcheck',async({page})=>{
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');
    await page.locator('#justAnInputBox').click();
    const index=0;
    for(let index = 0; index<15; index++){
    
    let choice = await page.locator('.comboTreeItemTitle').nth(index).all();
     for(let c of choice)
     await c.click();
    }
    await page.pause();
})