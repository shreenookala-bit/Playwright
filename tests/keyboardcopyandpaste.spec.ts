import{test,Page,chromium,Browser}from '@playwright/test';
test('keyboard copy paste test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let Firstname= page.getByRole('textbox',{name:'First Name'});
     await Firstname.fill('Sreelakshmi');

     await Firstname.press('ControlOrMeta+A');
     await Firstname.press('ControlOrMeta+C');

     let Lastname=  page.getByRole('textbox',{name:'Last Name'});
     await Lastname.press('ControlOrMeta+V');

     await page.waitForTimeout(2000);
     await Firstname.press('ControlOrMeta+A');
     await Firstname.press('Backspace');
     await page.waitForTimeout(2000)
     await Firstname.press('ControlOrMeta+Shift+R');
     await page.getByRole('link',{name:'Forgotten Password',exact:true}).click({modifiers:['ControlOrMeta']});

     await page.pause();

})