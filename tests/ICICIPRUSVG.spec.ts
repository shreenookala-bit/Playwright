import{test,Page,chromium,Browser} from '@playwright/test';

test('ICICI Prudent SVG Test',async({page})=>{
    await page.goto('https://www.iciciprulife.com/insurance-guide/financial-planning-tools-calculators/power-compounding-calculator.html')
    await page.waitForURL(/.*power-compounding-calculator.html.*/);
    let element = page.locator('.highcharts-markers .highcharts-point');
    let out = await element.all();
    let count = 1;
    for(let c of out){
        await c.hover();
        let box = await c.boundingBox();
        let x = box!.x + box!.width/2;
        let y = box!.y + box!.height/2;
        await page.mouse.move( x, y);
      console.log(count,':',await page.locator('.highcharts-tooltip').textContent());
      await page.waitForTimeout(200);
      count++;

    }
    await page.pause();
});

test('SVG for ICICI prudent',async({page})=>{
  await page.goto('https://www.iciciprulife.com/insurance-guide/financial-planning-tools-calculators/power-compounding-calculator.html');
  await page.waitForURL(/.*power-compounding-calculator.html.*/);
  let element = page.locator('.highcharts-markers .highcharts-point');
  let out = await element.all();
  let count=1;
  for(let c of out){
    await c.hover();
    let box = await c.boundingBox();
    let x = box!.x + box!.width/2;
    let y = box!.y + box!.height/2;
    await page.mouse.move(x,y);
    console.log(count,':',await page.locator('.highcharts-tooltip').textContent());
    await page.waitForTimeout(200);
    count++;
  }
    await page.pause();
})