
import{test,Page,chromium,Browser} from '@playwright/test'

test('Image page test', async({page}) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.getByAltText('naveenopencart').highlight();
    await page.waitForTimeout(5000);
    await page.getByAltText('naveenopencart').click();
    await page.waitForTimeout(4000);

})

test('Test of Data testid page',async({page}) => {

await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');
await page.getByTestId('email-input').fill('sree.lakshmi@gmail.com');
await page.waitForTimeout(5000);

})