import{test,Page,chromium,Browser}from '@playwright/test';
test('ShadowDom test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/shadow-dom.html');
    await page.getByRole('button',{name:'Click Me'}).click();
    await page.locator('#username').fill('Sreelakshmi');
    await page.waitForTimeout(3000);
    await page.locator('#email').fill('shree@gmail.com');
    await page.waitForTimeout(2000);
    await page.locator('#bio').fill('Testing the Shadow DOM Feature');
    await page.locator('#submit-btn').click();
    await page.locator('#inner-input').fill('I am Learning Playwright from Naveen Automation Labs');
    await page.locator('#deep-btn').click();
    await page.waitForTimeout(2000);
    await page.locator('#todo-1').check();
    await page.locator('#label-4').check();
    await page.locator('div.dropdown-box').click();
      await page.locator('#framework-select').selectOption(["puppeteer"]);
    await page.pause();
    
    });
    
