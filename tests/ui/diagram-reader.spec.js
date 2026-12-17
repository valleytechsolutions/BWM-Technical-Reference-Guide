import {test,expect} from '@playwright/test';
import {createHash} from 'node:crypto';

const original=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><text y="50">TX / RX</text></svg>');
const sha256=createHash('sha256').update(original).digest('hex');
const url='https://files.seeedstudio.com/example.svg';
test('Open, zoom, keep, reopen offline, remove and reject changed diagrams',async({page})=>{
 const record={id:'diagram-test',name:'Exact Board',brand:'Manufacturer',processor:'MCU',family:'Displays',
  revision:'1.2',assets:[],pinouts:0,sources:[],
  pinoutCoverage:{status:'linked-pinout',physicalCount:0,linkedPhysicalCount:1},
  documentation:{resources:[{url,sha256,label:'Header map',kind:'connector-reference',physicalPinout:true}]}};
 await page.route('**/catalog.json',route=>route.fulfill({json:{
  edition:'First Edition',stats:{referenceEntries:0,boardsWithFiles:0,physicalPinouts:0,brands:1},
  boards:[record],makerParts:[],power:[],wiringGuides:[]}}));
 let hits=0;
 await page.route(url,route=>{
  hits++;
  expect(route.request().headers().referer).toBeUndefined();
  return route.fulfill({headers:{'access-control-allow-origin':'*'},contentType:'image/svg+xml',body:hits===1?original:Buffer.from('changed')});
 });
 await page.goto('/');
 await page.getByRole('button',{name:'View Exact Board references'}).click();
 const open=page.getByRole('button',{name:'View in guide'});
 const dialog=page.getByRole('dialog',{name:'Diagram viewer'});
 await expect(open).toBeVisible();
 expect(hits).toBe(0);
 await open.click();
 const image=dialog.getByRole('img');
 await expect(image).toBeVisible();
 await expect.poll(()=>image.evaluate(el=>el.naturalWidth)).toBe(200);
 const width=(await image.boundingBox()).width;
 await dialog.getByRole('button',{name:'Zoom diagram in'}).click();
 await expect.poll(async()=>(await image.boundingBox()).width).toBeGreaterThan(width);
 await dialog.getByText('Keep a personal copy offline').click();
 await expect(dialog.getByText('Remove local copy')).toBeVisible();
 await page.keyboard.press('Escape');
 await expect(dialog).toHaveCount(0);
 await page.context().setOffline(true);
 await open.click();
 await expect(image).toBeVisible();
 expect(hits).toBe(1);
 await dialog.getByText('Remove local copy').click();
 await expect(dialog.getByText('Keep a personal copy offline')).toBeVisible();
 await dialog.getByText('Close diagram').click();
 await page.context().setOffline(false);
 await open.click();
 await expect(dialog.getByRole('alert')).toContainText('differs');
 await expect(image).toHaveCount(0);
 await dialog.locator('input[type=file]').setInputFiles({name:'copy.svg',mimeType:'image/svg+xml',buffer:original});
 await expect(image).toBeVisible();
 expect(hits).toBe(2);
});
