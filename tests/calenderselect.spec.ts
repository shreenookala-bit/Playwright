import{test,Page,chromium,Browser}from'@playwright/test';
test('calender select test',async({page})=>{
    await page.goto('https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');
    await page.locator('#datepicker').click();
    let month= await page.locator('span.ui-datepicker-month').textContent();
    let year= await page.locator('span.ui-datepicker-year').textContent();
    let currentmonthyear= `${month?.trim()} ${year?.trim()}`
    console.log(currentmonthyear);
    let Expectedmonthyear ="December 2027";
    while(true){
    if(currentmonthyear===Expectedmonthyear){
        await page.getByRole('link',{name:'21',exact:true}).click();
        break;
    }

    else {
        await page.getByTitle('Next').click();
        await page.waitForTimeout(1000);
        month=await page.locator('span.ui-datepicker-month').textContent();
        year=await page.locator('span.ui-datepicker-year').textContent();
        currentmonthyear=`${month?.trim()} ${year?.trim()}`
        console.log(currentmonthyear);

    }
}
await page.pause();
});

test('calender back select',async({page})=>{

    await page.goto('https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');
    await page.locator('#datepicker').click();
    let month=  await page.locator('span.ui-datepicker-month').textContent();
    let year= await page.locator('span.ui-datepicker-year').textContent();
    let currentmonthyear= `${month?.trim()}${year?.trim()}`
    console.log(currentmonthyear);
    let Expectmonthyear= "June 2024";
    while(true){
    if(currentmonthyear===Expectmonthyear){
        await page.getByRole('link',{name: '21', exact:true}).click();
        break;
    }
    else{
        await page.getByTitle('Prev').click();
        await page.waitForTimeout(500);
        month= await page.locator('span.ui-datepicker-month').textContent();
        year= await page.locator('span.ui-datepicker-year').textContent();
        currentmonthyear=`${month?.trim()} ${year?.trim()}`;
        console.log(currentmonthyear);
    }
   }
   await page.pause();
})