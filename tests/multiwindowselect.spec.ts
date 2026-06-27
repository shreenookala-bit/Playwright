import{test,Page,chromium,Browser}from '@playwright/test';
test('two window test',async({browser})=>{
    let context=await browser.newContext();
    let page= await context.newPage();
    await page.goto('https://orangehrm.com/contact-sales');

    let [childwindowpage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('link', {name:'About Us'}).click()
    ]);

   await childwindowpage.waitForLoadState();
    let allpages=context.pages()
    console.log("Total number page", allpages.length);
    await childwindowpage.bringToFront();
    console.log('The childwindowpage title:',await childwindowpage.title());
    await childwindowpage.close();

    await page.bringToFront();
    console.log('The page window title:', await page.title());

    await page.pause();
    
})

test('two window select',async({browser})=>{
    let context=await browser.newContext();
    let page= await context.newPage();
    await page.goto('https://orangehrm.com/contact-sales');
    let [ChildWindowpage]= await Promise.all([
     context.waitForEvent('page'),
    page.getByRole('link',{name: 'Contact Us'}).click()
    ]);
    await ChildWindowpage.waitForLoadState();
    let allpage= context.pages()
    console.log('Total number of pages:',allpage.length);
    await ChildWindowpage.bringToFront();
    console.log('The ChildWindowPage title:',await ChildWindowpage.title());
   await ChildWindowpage.close();
   await page.bringToFront();
   console.log('The parent page window:', await page.title());
   await page.pause();
})