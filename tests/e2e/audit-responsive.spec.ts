import {test,expect} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import {metrics,viewports} from './helpers/viewport';
for(const size of viewports) test(`exact viewport and complete audit ${size.width}x${size.height}`,async({browser})=>{
 const dir=`docs/evidence/static-silver/audit-regression/${size.width}`;await mkdir(dir,{recursive:true});
 const context=await browser.newContext({viewport:size,deviceScaleFactor:1,isMobile:false,hasTouch:false});const page=await context.newPage();
 try{
  await page.setContent('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}</style><h1>Viewport infrastructure preflight</h1>');
  const preflight=await metrics(page,size,await page.screenshot({path:`${dir}/preflight.png`,scale:'css',fullPage:false}));
  await writeFile(`${dir}/preflight.json`,JSON.stringify({...preflight,browserVersion:browser.version(),playwrightVersion:require('@playwright/test/package.json').version},null,2));
  const badResponses:string[]=[];page.on('response',r=>{if(r.status()>=400)badResponses.push(`${r.status()} ${r.url()}`)});
  await page.goto('/audit.html');await page.getByRole('button',{name:'Load and verify all 81 images'}).click();
  await expect(page.locator('#verification')).toContainText('"count": 81');const decoded=JSON.parse(await page.locator('#verification').innerText());expect(decoded.failures).toEqual([]);expect(decoded.overflow).toBe(false);expect(badResponses).toEqual([]);
  const layout=await page.locator('main figure').evaluateAll(figures=>figures.map(figure=>{
   const img=figure.querySelector('img')!;const frame=figure.querySelector('a')!;const caption=figure.querySelector('figcaption')!;const style=getComputedStyle(img);const fr=frame.getBoundingClientRect();const ir=img.getBoundingClientRect();const cap=caption.getBoundingClientRect();const fig=figure.getBoundingClientRect();
   const scale=Math.min(ir.width/img.naturalWidth,ir.height/img.naturalHeight);return{id:(figure as HTMLElement).dataset.id,decoded:img.complete&&img.naturalWidth>0,objectFit:style.objectFit,drawWidth:img.naturalWidth*scale,drawHeight:img.naturalHeight*scale,frameWidth:fr.width,frameHeight:fr.height,ratioError:Math.abs(img.naturalWidth/img.naturalHeight-Number(img.dataset.ratio)),captionContained:cap.left>=fig.left&&cap.right<=fig.right+1&&cap.bottom<=fig.bottom+1};
  }));
  expect(layout).toHaveLength(81);for(const item of layout){expect(item.decoded,item.id).toBe(true);expect(item.objectFit).toBe('contain');expect(item.drawWidth).toBeLessThanOrEqual(item.frameWidth+1);expect(item.drawHeight).toBeLessThanOrEqual(item.frameHeight+1);expect(item.ratioError).toBeLessThan(.006);expect(item.captionContained,item.id).toBe(true)}
  await page.evaluate(()=>scrollTo(0,0));const audit=await metrics(page,size,await page.screenshot({path:`${dir}/top.png`,scale:'css',fullPage:false}));
  await page.evaluate(()=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)/2));await page.screenshot({path:`${dir}/middle.png`,scale:'css',fullPage:false});
  await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await page.screenshot({path:`${dir}/bottom.png`,scale:'css',fullPage:false});
  for(const id of ['major-08','major-00','major-16'])await page.locator(`figure[data-id="${id}"]`).screenshot({path:`${dir}/${id}-full-figure.png`,scale:'css'});
  await writeFile(`${dir}/audit.json`,JSON.stringify({...audit,decoded,layout,badResponses},null,2));
 }finally{await context.close()}
});
