
import{test,Page,chromium,Browser}from '@playwright/test'

test('Form filling for Magazine',async({page})=> {
    await page.goto('https://www.magupdate.co.uk/magazine-subscription/phrr');
    await page.getByRole('radio',{name:'I do not wish to receive FREE copies of HR Magazine regularly'}).click();
    await page.waitForTimeout(1000);
    await page.getByRole('textbox',{name:'Title',exact:true}).fill('HR Magazine');
    await page.getByRole('textbox',{name:'Initials',exact:true}).fill('Magazine info');
    await page.getByRole('textbox',{name:'Forename'}).fill('Supervisor');
    await page.getByRole('textbox',{name:'Surname'}).fill('Superstar');
    await page.getByRole('textbox',{name:'Internal Routing code'}).fill('123456');
    await page.getByRole('textbox',{name:'Email'}).fill('test123@gmail.com');
    await page.waitForTimeout(2000);
    await page.getByRole('textbox',{name:'Direct Telephone'}).fill('9988771122');
    await page.getByRole('textbox',{name:'Job Title'}).fill('Sr.Supervisor');
    await page.waitForTimeout(2000);
    await page.getByRole('textbox',{name:'Company Name'}).fill('LMT limited');
    await page.getByRole('textbox',{name:'Address'}).nth(0).fill('3-8-2,Street Road');
    await page.getByRole('textbox',{name:'Address'}).nth(1).fill('Old Madras university');
    await page.getByRole('textbox',{name:'Address'}).nth(2).fill('Bangalore')
    await page.getByRole('textbox',{name:'Town'}).fill('cox Town')
    await page.getByRole('textbox',{name:'County'}).fill('Karanataka');
    await page.locator('#Contact_CountryCode').selectOption({value:"IN"});
    await page.getByRole('textbox',{name:'Postcode'}).fill('560010')
    await page.getByRole('textbox',{name:'Company Telephone Number'}).fill('6579781814');
    await page.getByRole('textbox',{name:'Company Website'}).fill('WWW.LMTlimited.com');
    await page.waitForTimeout(3000);
});


test('Multiple selection',async({page})=>{
    await page.goto('https://www.magupdate.co.uk/magazine-subscription/phrr');
    await page.getByRole('radio',{name:'I do not wish to receive FREE copies of HR Magazine regularly'}).click();
    await page.waitForTimeout(1000);
    await page.locator('#Contact_CountryCode').highlight();
    await page.locator('#Contact_CountryCode').selectOption({value:"IN"});
    await page.waitForTimeout(2000);
    await page.locator('#Question-100034').selectOption({value:"D"});
    await page.waitForTimeout(2000);
    await page.locator('#Question-758').selectOption({value:"HRJF-D"});
    await page.waitForTimeout(2000);
    await page.locator('#Question-875').fill('No');
    await page.locator('#Question-759').selectOption({value:"HRIND-F"});
    await page.locator('#Question-762').selectOption({value:"HRHRE-D"});
    await page.locator('#Question-874').fill('50');
    await page.locator('#Question-876').fill('No');
    await page.waitForTimeout(2000);
    await page.locator('#Question-763').selectOption({value:"HRBUD-C"});
    await page.getByLabel('CSR (Corporate Social Responsibility)').click();
    await page.getByLabel('Learning & Development').check();
    await page.getByLabel('Talent').check();
    await page.waitForTimeout(2000);
    await page.locator('#Question-639').fill('JA');
    
    await page.getByRole('button',{name:'Submit Request'}).click();
   
    await page.pause();
});