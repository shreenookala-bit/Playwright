

import{ Browser, Page, chromium,firefox,webkit} from "playwright";

(async() => {
    let browser: Browser = await chromium.launch({ headless: false, channel: 'chrome'});
    let page: Page = await browser.newPage();
    await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.getByRole ('textbox',{name: 'E-Mail Address'}).fill('lakshmi.nookala@gmail.com');
    await page.getByRole ('textbox',{name: 'Password'}).fill('12345678');
    await page.getByRole ('button' ,{name: 'Login'}).click();
    await page.waitForSelector("img[title ='naveenopencart']");
    await page.waitForTimeout(5000);
    await page.context().storageState({ path: 'storagestate.json'});
    await browser.close();
}
)();