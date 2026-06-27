import{test,Page,chromium,Browser}from '@playwright/test'

test('xpath test',async({page}) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.locator("//input[@id='input-firstname']").pressSequentially('Sreelakshmi',{delay:500});
    await page.locator("//input[@placeholder='E-Mail']").fill('nookala@gmail.com');
    await page.pause();
    await page.locator("//input[@name='agree']").click();
    let header = await page.locator("//h1[text()='Register Account']").textContent();
    // let header = await page.locator("//h1[text()='Register Account']").innerText();
    console.log(header);

})