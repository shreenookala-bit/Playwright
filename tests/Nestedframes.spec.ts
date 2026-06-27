import{test,Page,chromium,Browser}from '@playwright/test';
test('Nested Frame test',async({page})=>{
    await page.goto('https://www.dezlearn.com/nested-iframes-example/');
    await page.frameLocator('#parent_iframe').frameLocator('#iframe1').getByRole('button',{name:'Click here'}).click();
    await page.pause();
})

test('Nested Frame with variable',async({page})=>{
    await page.goto('https://www.dezlearn.com/nested-iframes-example/');
    let ParentFrame= page.frameLocator('#parent_iframe');
    let ChildFrame= ParentFrame.frameLocator('#iframe1');
    await ChildFrame.getByRole('button',{name:'Click here'}).click();
    let msg=await ChildFrame.locator('#processing').innerText();
    console.log(msg);

    console.log('-----------');
    await ParentFrame.getByRole('button',{name:'Click here'}).click();
    let Outermsg = await ParentFrame.locator('#Processing').innerText();
    console.log(Outermsg);
    await page.pause();
})

test('Nested Frame test with click',async({page})=>{
    await page.goto('https://www.dezlearn.com/nested-iframes-example/');

    let ParentFrame= await page.frameLocator('#parent_iframe');
    let ChildFrame= ParentFrame.frameLocator('#iframe1');
    await ChildFrame.getByRole('button',{name:'Click Here'}).click();
    let mesg = await ChildFrame.locator('#processing').innerText();
    console.log(mesg);

    console.log('-----------------');
    await ParentFrame.getByRole('button',{name:'Click Here'}).click();
    let Outermesg= await ParentFrame.locator('#processing').innerText();
    console.log(Outermesg);
    //await page.frameLocator('#parent_iframe').frameLocator('#iframe1').getByRole('button',{name:'Click Here'}).click();
    //let Outmesg = await page.locator('div.Nested iFrames Example').getByRole('heading',{level:2}).innerText();
    let Outmsg= await page.getByRole('heading', { name: 'Nested iFrames Example' }).innerText();
    console.log(Outmsg);
    await page.pause();

})