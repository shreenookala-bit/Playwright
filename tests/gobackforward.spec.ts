
import{test,Page,chromium,Browser} from '@playwright/test'

test('Go forward button test',async({page}) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    console.log(await page.title());
    await page.goto('https://www.amazon.in/gp/product/B0DX6P3RX9/ref=ox_sc_act_title_1?th=1');
    console.log(await page.title());

    await page.goBack();
    console.log(await page.title());

    await page.goForward();
    console.log(await page.title());
    
    await page.goBack();
    console.log(await page.title());

    await page.reload();

})