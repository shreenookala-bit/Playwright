
import{test,Page,chromium,Browser} from '@playwright/test';

test('Fetch text value',async({page}) => {

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    // await page.getByRole('textbox',{name:'First Name'}).fill('Nookala Sreelakshmi');
    
    let Placeholderval = await page.getByRole('textbox',{name:'First Name'}).getAttribute('Placeholder');
    console.log(Placeholderval);

    let hrefval= await page.getByRole('link',{name:'Forgotten Password'}).getAttribute('href');
        console.log('hrefval');
    }
    )
