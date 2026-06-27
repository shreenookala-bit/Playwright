import{test,Page,chromium,Browser, Locator} from '@playwright/test'

test('Multiple window handle',async({browser})=>{
    let context= await browser.newContext();
    let page= await context.newPage();
    await page.goto('https://orangehrm.com/contact-sales');
    let links:Locator[]= [ 
        page.getByRole('link',{name:'About Us'}),
        page.getByRole('link',{name:'Contact Us'}),
        page.getByRole('link',{name:'Press Releases'}),
        page.getByRole('link',{name:'Become a Partner'}),
        page.getByRole('link',{name:'Careers'}),

    ];
     let childwindowpages: Page[]=[]

     for(let link of links){
      let [childwindow]= await Promise.all([
        context.waitForEvent('page'),
        link.click()
      ]);  
      await childwindow.waitForLoadState();
     childwindowpages.push(childwindow);
    };
    console.log('Total pages:',context.pages().length);
   
    for(let i=0; i<childwindowpages.length; i++){
        let child = childwindowpages[i];
        await child.bringToFront();
        console.log(await child.title());
        await child.close();
        await page.waitForTimeout(200);

    }
    await page.bringToFront();
    console.log('Parent Window title:',await page.title());
    console.log('Total remaining page:',context.pages().length);
    await page.pause();


});