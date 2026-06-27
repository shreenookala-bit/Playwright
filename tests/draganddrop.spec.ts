import{test,Page,chromium,Browser} from '@playwright/test'
test('drag and drop handle',async({page})=>{
await page.goto('https://jqueryui.com/resources/demos/droppable/default.html');
let source= page.locator('#draggable');
let target= page.locator('#droppable');
await page.waitForTimeout(2000);
await source.dragTo(target);
await page.pause();
})