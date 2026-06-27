import{test,Page,chromium,Browser, Locator} from '@playwright/test';

test('All element in the login page',async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let allTest = await page.locator('//a[@href]').allInnerTexts();

    for( let e of allTest){
        console.log(e);
    }

});

test('all elements in the page',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let alltext= await page.locator('//a[@href]').allInnerTexts();
    for(let e of alltext){
        console.log(e);
    }
})

test('all the elements in the page',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let alltext = await page.locator('//a[@href]').allInnerTexts();
    for(let e of alltext){
        console.log(e);
    }
})