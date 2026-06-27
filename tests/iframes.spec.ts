import{test,Page,chromium,Browser, FrameLocator, Frame}from'@playwright/test';

test('Iframe test',async({page})=>{
    await page.goto('https://formsite.com/templates/registration-form-templates/vehicle-registration-form');
    await page.getByTitle('Vehicle-Registration-Forms-and-Examples').click();
    let frameLocator:FrameLocator= page.frameLocator('#frame-one748593425')
              await frameLocator.getByRole('textbox',{name:'Location'}).fill('Bangalore');
              await frameLocator.locator('#RESULT_TextField-1').fill('My Title');
              await page.waitForTimeout(3000);
              await frameLocator.locator('#RESULT_TextArea-5').fill('My Description');
              await frameLocator.locator('#RESULT_TextField-8').fill('Sreelakshmi');
              await frameLocator.locator('#RESULT_TextField-12').fill('Bangalore City');
              await frameLocator.locator('#RESULT_TextField-15').fill('1122334455');
              await page.waitForTimeout(3000);
              await frameLocator.locator('#RESULT_TextField-16').fill('lakshmi@gmail.com');
              await frameLocator.locator('.submit_button').click();
              let header=await page.locator('.details__form-preview-title').innerText();
              console.log(header);
    await page.pause();
})

test('open frame header',async({page})=>{
    await page.goto('https://www.londonfreelance.org/courses/frames/index.html')
    let header = await page.frameLocator('[name="main"]').getByRole('heading',{level: 2}).innerText();
    console.log(header);
   
    let footer = await page.frameLocator('[name="bot"]').getByRole('heading',{level:2}).innerText();
    console.log(footer);
})

test('total number of frames',async({page})=>{
     await page.goto('https://www.londonfreelance.org/courses/frames/index.html');
     let framecount= page.frames().length;
     console.log(framecount);
     await page.pause();

})
test('All frames test',async({page})=>{
    await page.goto('https://www.londonfreelance.org/courses/frames/index.html');
    let Allframes:Frame[]= page.frames(); 
    let Framecount= Allframes.length;
    for(let fr of Allframes){
       let framename = fr.name();
       let frameURL= fr.url();
       console.log(framename, ':', frameURL);
    }
    await page.pause();
    
});