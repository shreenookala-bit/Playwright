import{test,Page,chromium,Browser} from '@playwright/test';
test('JS alert prompt test',async({page})=>{

    //1.Alert - just accept it
     page.on('dialog',async(popup)=>{
         if(popup.type()==='alert'){
           await popup.accept();
         }
     })

     //2. Confirm - just accept it

     page.on('dialog',async(popup)=>{
         if(popup.type()==='confirm'){
             await popup.accept(); //click ok
             //await popup.dismiss; // click cancel
        }
     })

     //3. Promopt - pass text and accept 
     page.on('dialog',async(popup)=>{
         if(popup.type()==='prompt'){
             await popup.accept('Naveen Automation Labs');  //click ok
        }
     })


    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.getByRole('button',{name:'Click for JS Alert'}).click();
    await page.getByRole('button',{name:'Click for JS Confirm'}).click();
    await page.getByRole('button',{name:'Click for JS Prompt'}).click();
    
    await page.pause();
})

test('JS Alert Test',async({page})=>{

   page.on('dialog',async(popup)=>{
    if(popup.type()==='alert'){
        await popup.accept();
    }
   })

   page.on('dialog',async(popup)=>{
    if(popup.type()==='confirm'){
        await popup.accept();

    }
   })

   page.on('dialog',async(popup)=>{
    if(popup.type()==='prompt'){
        await popup.accept('Automation Learning in Progress');
    }
   })

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.getByRole('button',{name:'Click for JS Alert'}).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button',{name:'Click for JS Confirm'}).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button',{name:'Click for JS Prompt'}).click();
    await page.pause();
})