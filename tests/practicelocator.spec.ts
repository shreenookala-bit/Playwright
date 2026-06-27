
import{test,Page,chromium, Browser} from '@playwright/test';


test('register page login', async({page}) => {
   await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
   await page.getByRole('textbox',{name:'E-Mail Address'}).fill('shreenookala@gmail.com');
   await page.waitForTimeout(5000);
   await page.getByRole('link',{name:'Forgotten Password'}).first().click();
   await page.pause();
   await page.getByRole('textbox',{name:'E-Mail Address'}).fill('shreenookala@gmail.com');
   await page.getByRole('button',{name:'Continue'}).click();

}
)


test('Open cart page', async({page}) => {
    
   await page.goto ('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
   await page.pause();
   await page.getByRole('link',{name:'Forgotten Password'}).first().click();
   await page.waitForTimeout(3000);
   await page.close();
}
)