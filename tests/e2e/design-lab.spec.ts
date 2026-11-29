import {test,expect,type Page} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import {viewports,metrics} from './helpers/viewport';
const evidence='docs/evidence/static-silver/lab-regression';
const diag=async(page:Page)=>JSON.parse(await page.locator('main.design-lab:visible #current-diagnostics').textContent()??'{}');
const config=async(page:Page)=>JSON.parse(await page.locator('main.design-lab:visible #current-configuration').textContent()??'{}');
async function ready(page:Page){await page.goto('/design-lab');await expect(page.locator('#current-diagnostics')).toHaveCount(1);await expect.poll(async()=>(await diag(page)).backend).not.toBe('Initializing');await expect(page.getByTestId('atmosphere')).toBeVisible()}
for(const width of [1440,390])test(`three visual directions and clean preview at ${width}`,async({browser})=>{
 const size={width,height:width===390?844:900};const context=await browser.newContext({viewport:size,deviceScaleFactor:1});const page=await context.newPage();await mkdir(evidence,{recursive:true});const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 try{await ready(page);for(const [id,name] of [['gothic','Gothic Sanctuary'],['astral','Astral Abyss'],['golden','Golden Arcana']]){
  await page.getByRole('button',{name:new RegExp(name)}).click();await page.waitForTimeout(1200);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const bytes=await page.screenshot({path:`${evidence}/${id}-${width}.png`,scale:'css',fullPage:false});await writeFile(`${evidence}/${id}-${width}.json`,JSON.stringify({viewport:await metrics(page,size,bytes),diagnostics:await diag(page),config:await config(page)},null,2));
 }
 await page.getByRole('button',{name:'Clean preview',exact:true}).click();await page.screenshot({path:`${evidence}/clean-card-${width}.png`,scale:'css',fullPage:false});await page.getByRole('button',{name:/Exit clean preview/}).click();await page.getByRole('button',{name:'Background only',exact:true}).click();await page.getByRole('button',{name:'Clean preview',exact:true}).click();await page.screenshot({path:`${evidence}/clean-background-${width}.png`,scale:'css',fullPage:false});expect(errors).toEqual([]);
 }finally{await context.close()}
});
for(const size of viewports)test(`design lab responsive layout ${size.width}`,async({browser})=>{const context=await browser.newContext({viewport:size,deviceScaleFactor:1});const page=await context.newPage();try{await ready(page);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await page.getByRole('button',{name:'Content preview',exact:true}).click();await page.screenshot({path:`${evidence}/content-${size.width}.png`,scale:'css'});await page.getByRole('button',{name:'Mobile preview',exact:true}).click();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)}finally{await context.close()}});
test('live controls, draft switching, save, export and validated import',async({page})=>{
 await page.setViewportSize({width:1440,height:900});await ready(page);
 await page.getByRole('spinbutton',{name:'Background opacity',exact:true}).fill('0.55');expect((await config(page)).config.background.opacity).toBe(.55);await expect(page.locator('[data-layer=background]')).toHaveCSS('opacity','0.55');
 await page.getByRole('button',{name:/Astral Abyss/}).click();await page.getByRole('button',{name:/Gothic Sanctuary/}).click();expect((await config(page)).config.background.opacity).toBe(.55);
 await page.context().grantPermissions(['clipboard-read','clipboard-write']);await page.getByRole('button',{name:'Copy configuration',exact:true}).click();expect(JSON.parse(await page.evaluate(()=>navigator.clipboard.readText())).config.background.opacity).toBe(.55);
 await page.getByRole('button',{name:'Save locally'}).click();await page.reload();await expect.poll(async()=>(await config(page)).config.background.opacity).toBe(.55);
 const downloadEvent=page.waitForEvent('download');await page.getByRole('button',{name:'Export JSON'}).click();const download=await downloadEvent;await download.saveAs(`${evidence}/exported-configuration.json`);
 await page.getByRole('button',{name:'Import JSON',exact:true}).click();await page.getByLabel('JSON configuration',{exact:true}).fill('{"version":99,"preset":"gothic","config":{}}');await page.getByRole('button',{name:'Apply configuration'}).click();await expect(page.getByRole('dialog')).toBeVisible();await expect(page.getByRole('dialog')).toContainText('Unsupported configuration version');expect((await config(page)).config.background.opacity).toBe(.55);
 const file=await config(page);file.config.background.opacity=.64;await page.getByLabel('JSON configuration',{exact:true}).fill(JSON.stringify(file));await page.getByRole('button',{name:'Apply configuration'}).click();await expect(page.getByRole('dialog')).not.toBeVisible();expect((await config(page)).config.background.opacity).toBe(.64);
 await page.getByRole('button',{name:'Reset',exact:true}).click();expect((await config(page)).config.background.opacity).toBe(.78);
 await page.getByRole('button',{name:'Close controls'}).click();await expect(page.getByRole('complementary',{name:'Atmosphere controls'})).not.toBeVisible();await page.getByRole('button',{name:'Controls',exact:true}).click();await expect(page.getByRole('complementary',{name:'Atmosphere controls'})).toBeVisible();
});
test('pause, reduced motion, particle scaling',async({browser})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const page=await context.newPage();try{await ready(page);await expect.poll(async()=>(await diag(page)).particles).toBe(61);expect((await diag(page)).renderDpr).toBe(1.25);
 await page.getByRole('button',{name:'Pause animation'}).click();await expect.poll(async()=>(await diag(page)).status).toBe('Paused');const frame=(await diag(page)).frames;await page.waitForTimeout(600);expect((await diag(page)).frames).toBe(frame);
 await page.getByRole('button',{name:'Resume animation'}).click();await expect.poll(async()=>(await diag(page)).status).toBe('Running');
 await page.emulateMedia({reducedMotion:'reduce'});await expect.poll(async()=>(await diag(page)).status).toBe('Reduced motion');expect((await diag(page)).particles).toBe(0);await writeFile(`${evidence}/reduced-motion.json`,JSON.stringify(await diag(page),null,2));
 await page.emulateMedia({reducedMotion:'no-preference'});
 }finally{await context.close()}
});
test('WebGL unavailable fallback, context loss and clean recovery',async({browser})=>{
 const fallback=await browser.newContext({viewport:{width:1280,height:720}});await fallback.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(this:HTMLCanvasElement,type:string,...args:unknown[]){if(type==='webgl'||type==='webgl2')return null;return get.apply(this,[type,...args] as any)} as typeof get});const page=await fallback.newPage();try{await ready(page);await expect.poll(async()=>(await diag(page)).backend).toContain('Canvas 2D fallback');await page.screenshot({path:`${evidence}/canvas-fallback.png`});await writeFile(`${evidence}/canvas-fallback.json`,JSON.stringify(await diag(page),null,2))}finally{await fallback.close()}
 const context=await browser.newContext();const p=await context.newPage();try{await ready(p);const supported=await p.getByTestId('field-webgl').evaluate(canvas=>{const gl=(canvas as HTMLCanvasElement).getContext('webgl');const ext=gl?.getExtension('WEBGL_lose_context');if(!ext)return false;ext.loseContext();setTimeout(()=>ext.restoreContext(),1000);return true});expect(supported).toBe(true);await expect.poll(async()=>(await diag(p)).backend).toContain('context lost');await expect.poll(async()=>(await diag(p)).backend,{timeout:10000}).toContain('WebGL 1');await writeFile(`${evidence}/context-restored.json`,JSON.stringify(await diag(p),null,2))}finally{await context.close()}
});
