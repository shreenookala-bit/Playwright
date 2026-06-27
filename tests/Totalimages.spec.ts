import{test,Page,chromium,Browser, Locator} from'@playwright/test';

test('Total images in Flipkart',async({page})=>{
    await page.goto('https://www.flipkart.com/');
    let Allimages:Locator[] = await page.locator('img').all();
    let Totalimages= Allimages.length;
    console.log('Total images in Flipkart:', Totalimages);
    for(let e of Allimages){
        let altVal= await e.getAttribute('altVal');
        let src = await e.getAttribute('src');
        console.log(altVal, ':', src);
    }
})

test('Images in amazon page',async({page})=>{
    await page.goto('https://www.amazon.in/Samsung-Galaxy-F06-Lit-Violet/dp/B0FQBX87B7/?_encoding=UTF8&pd_rd_w=0yife&content-id=amzn1.sym.9edad6de-f85d-41dd-a893-96a2a0223a93%3Aamzn1.symc.b1464ab7-6d6a-4fc8-be8f-f2e9bcc64228&pf_rd_p=9edad6de-f85d-41dd-a893-96a2a0223a93&pf_rd_r=BP1Z3608949CXEQ68HPZ&pd_rd_wg=PZOOx&pd_rd_r=deb9eee0-f4d7-4d1e-a7c8-86e619e871e5&ref_=pd_hp_d_btf_ci_mcx_mr_ca_id_hp_d');
    let allimages:Locator[]= await page.locator('img').all();
    let totalimage= allimages.length;
    console.log('Total images in login:', totalimage);
     for(let e of allimages){
        let Altval = await e.getAttribute('altval');
        let src = await e.getAttribute('src');
       console.log(Altval,':', src);
    }
})