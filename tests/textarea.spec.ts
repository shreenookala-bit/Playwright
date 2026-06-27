 
 import{test,Page,chromium,Browser} from '@playwright/test'

 test('textarea page test', async({page}) => {
     await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=42&search=apple');

     let address=`Flatno 202,
         SLV Vajra, Block'C',
         Horamavu,
         Banaglore -560024.` 
     await page.getByRole('textbox',{name:'Textarea'}).fill(address);
     await page.waitForTimeout(5000);
     await page.getByRole('checkbox',{name:'Checkbox 3 (+$36.00)'}).highlight();
     await page.getByRole('checkbox',{name:'Checkbox 3 (+$36.00)'}).click();
     await page.getByLabel('Text').first().highlight();
     await page.waitForTimeout(5000);


 }
)