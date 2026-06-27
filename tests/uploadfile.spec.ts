import{test,Page,chromium,Browser}from'@playwright/test'
test('file upload test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
    await page.locator('#single-file').setInputFiles("C://Users/Admin/Desktop/Scripts screenshot/fileupload script.png");
    await page.pause();
    await page.locator('#single-file').setInputFiles([]);
})

test('multi file upload',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
    await page.locator('#multi-file').setInputFiles(["C://Users/Admin/Desktop/Scripts screenshot/fileupload script.png", 
        "C://Users/Admin/Desktop/Scripts screenshot/multiple fileupload script.png",
         "C://Users/Admin/Desktop/Scripts screenshot/all regions details.png"]);
         await page.pause();
});

test('file upload practice test',async({page})=>{
    await page.goto('https://practice.expandtesting.com/upload#google_vignette');
    await page.locator('#fileInput').setInputFiles("C://Users/Admin/Desktop/config file.txt");
    await page.waitForTimeout(1000);
    await page.getByRole('button',{name:'Upload'}).click();
    await page.pause();
})

test('file upload without type is file',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
    let [fileupload]= await Promise.all([
       page.waitForEvent('filechooser'),
       page.locator('#custom-upload-btn').click()]);

       await fileupload.setFiles("C://Users/Admin/Desktop/New Playwright file.png");
        await page.waitForTimeout(2000);
      await fileupload.setFiles(["C://Users/Admin/Desktop/New Playwright file.png",
        "C://Users/Admin/Desktop/Scripts screenshot/multiple fileupload script.png",
         "C://Users/Admin/Desktop/Scripts screenshot/all regions details.png"]);
         await page.pause();
         await fileupload.setFiles([]);
         await page.pause();
})