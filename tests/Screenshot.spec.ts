import{test, Page, chromium,Browser} from '@playwright/test';

test('screenshot page test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    //await page.screenshot({path :'Loginpage.png', fullPage:true });
    await page.screenshot({path:'Login.png'});

    let screenshot = await page.screenshot({fullPage: true});
    await test.info().attach('loginpage',{body:screenshot,contentType:'image/png'} 
    )
    
    await page.pause();
})