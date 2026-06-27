import{test,Page,chromium,Browser} from '@playwright/test';

test('Home Login page',async({page})=>{
 
      await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
      await page.getByRole('textbox',{name:'First Name'}).fill('Lakshmi');
      await page.getByPlaceholder('Last Name').pressSequentially('Nookala',{delay:500});
      await page.getByPlaceholder('E-Mail').highlight();
      await page.getByPlaceholder('E-Mail').fill('Lakshmi1.nookala@gmail.com');
      await page.getByRole('textbox',{name:'Telephone'}).fill('1234567890');
      await page.waitForTimeout(3000);
      await page.getByRole('textbox',{name:'* Password',exact:true}).fill('11223344');
      await page.getByRole('textbox',{name:'Password Confirm'}).fill('11223344');
      await page.waitForTimeout(5000);
      await page.getByRole('radio',{name:'Yes'}).click();
      await page.getByRole('checkbox').click();
      await page.waitForTimeout(5000);
      await page.getByRole('button',{name:'Continue'}).click();

}
    )
