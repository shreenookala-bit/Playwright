import{test,Page,chromium,Browser, expect} from '@playwright/test';

test('download file test', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/download');
    let [download]= await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('link',{name:'sample.pdf'}).click()
]);
  expect(await download.failure()).toBeNull();
   console.log('downlaod file:', download.suggestedFilename());
   let filepath= './downloads/'+ download.suggestedFilename();
   await download.saveAs(filepath);
   await page.pause();
})