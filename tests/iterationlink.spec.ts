import{test,Page,chromium,Browser, Locator} from '@playwright/test';

test('iteration page link',async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    let allLinks:Locator[]= await page.locator('a.list-group-item').all();

    for(let e of allLinks){

    await e.highlight();
    let linkText = (await e.innerText()).trim();
    console.log(linkText);
    await page.waitForTimeout(1000);
    if(linkText ==='Transactions'){
        await e.click();
        break;
    }
    };
    await page.pause();
})


test('Register link test',async({page})=> {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let link:Locator[]= await page.locator('a.list-group-item').all();
    for(let e of link){
        await e.highlight();
        let textlink = (await e.innerText()).trim();
        console.log(textlink);
        // await page.waitForTimeout(2000);
        if(textlink ==='Register'){
            await e.click();
            break;
        } 
    }
    await page.pause();
    
})

test('Open iteration Page',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let alllink:Locator[]= await page.locator('a.list-group-item').all();
    for(let e of alllink){
        await e.highlight();
        let linktext = (await e.innerText()).trim();
        console.log(linktext);
        await page.waitForTimeout(2000);
        if(linktext==='Forgotten Password'){
        await e.click();
        break;
        }
    }
    await page.pause();
})

test('page link select',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let alllink:Locator[]= await page.locator('a.list-group-item').all();
    for(let e of alllink){
        await e.highlight();
        let linktext= (await e.innerText()).trim()
        console.log(linktext);
        await page.waitForTimeout(1000);
        if(linktext==='Forgotten Password'){
            await e.click();
        break;
    }}
    await page.pause();
})

test('Open all links',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let alllinks:Locator[]= await page.locator('a.list-group-item').all();
    for(let e of alllinks){
        await e.highlight();
        let linktext=(await e.innerText()).trim();
        console.log(linktext);
        await page.waitForTimeout(2000);
        if(linktext==='Transactions'){
            await e.click();
            break;
        }
    }
 await page.pause();
})

test('open links in home page',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let alllinks:Locator[] = await page.locator('a.list-group-item').all();
    for(let e of alllinks){
        await e.highlight();
        let linktext=(await e.innerText()).trim();
        console.log(linktext);
        await page.waitForTimeout(1000);
        if(linktext==='Forgotten Password'){
            await e.click();
            break;
        }

        }
        await page.pause();
    }
)