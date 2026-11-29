import {test,expect} from '@playwright/test';
import {writeFile,mkdir} from 'node:fs/promises';
test.beforeAll(async()=>{await mkdir('docs/evidence/static-silver/lab-regression',{recursive:true})});
const diag=async(page:any)=>JSON.parse(await page.locator('main.design-lab:visible #current-diagnostics').textContent());
test('every layer toggle is real, Canvas unavailable stays usable, and keyboard can exit clean mode',async({browser})=>{
 const context=await browser.newContext({viewport:{width:1440,height:900}});const page=await context.newPage();try{
  await page.goto('/design-lab');await expect.poll(async()=>(await diag(page)).backend).not.toBe('Initializing');
  for(const [group,name] of [['background','Background'],['depth','Depth'],['geometry','Sacred geometry'],['lighting','Global lighting'],['vignette','Vignette']]){
   const details=page.locator('.control-scroll details').filter({has:page.locator('summary').filter({hasText:new RegExp(`^${name}\\+$`)})});
   const toggle=page.getByRole('checkbox',{name:`${name} enabled`,exact:true});
   if(!await toggle.isVisible())await details.locator('summary').click();
   await toggle.uncheck();await expect(page.locator(`[data-layer="${group}"]`)).not.toBeVisible();await toggle.check();
  }
  await page.getByRole('button',{name:'Clean preview',exact:true}).click();await expect(page.getByRole('complementary')).not.toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('complementary')).toBeVisible();
 }finally{await context.close()}
 const fallback=await browser.newContext();await fallback.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=function(){return null} as typeof HTMLCanvasElement.prototype.getContext});const p=await fallback.newPage();try{await p.goto('/design-lab');await expect.poll(async()=>(await diag(p)).backend).toContain('CSS static fallback');await expect(p.locator('[data-layer=background]')).toBeVisible();await p.getByRole('button',{name:/Golden Arcana/}).click();await expect(p.locator('.scene-caption')).toContainText('Golden Arcana');await writeFile('docs/evidence/static-silver/lab-regression/no-canvas.json',JSON.stringify(await diag(p),null,2))}finally{await fallback.close()}
});
test('navigation teardown clears animation work across repeated visits',async({browser})=>{
 const context=await browser.newContext();await context.addInitScript(()=>{
  const pending=new Set<number>();const request=window.requestAnimationFrame.bind(window),cancel=window.cancelAnimationFrame.bind(window);window.requestAnimationFrame=(cb:FrameRequestCallback)=>{let id=0;id=request(t=>{pending.delete(id);cb(t)});pending.add(id);return id};window.cancelAnimationFrame=id=>{pending.delete(id);cancel(id)};(window as any).__pendingFrames=pending;
 });const p=await context.newPage();try{await p.goto('/design-lab');await expect.poll(async()=>(await diag(p)).frames).toBeGreaterThan(10);const counts=[];
 for(let i=0;i<3;i++){counts.push(await p.evaluate(()=>(window as any).__pendingFrames.size));await p.goto('/audit.html');expect(await p.evaluate(()=>(window as any).__pendingFrames.size)).toBe(0);await p.goto('/design-lab');await expect.poll(async()=>(await diag(p)).frames).toBeGreaterThan(10)}
 expect(Math.max(...counts)).toBeLessThanOrEqual(2);await writeFile('docs/evidence/static-silver/lab-regression/lifecycle.json',JSON.stringify({method:'Instrumented pending rAF across three navigation/unmount/remount cycles, not a heap leak proof',counts},null,2))
 }finally{await context.close()}
});
test('controlled Page Visibility input stops and restarts the single animation loop',async({page})=>{
 await page.goto('/design-lab');await expect.poll(async()=>(await diag(page)).frames).toBeGreaterThan(5);
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'))});
 await expect.poll(async()=>(await diag(page)).status).toBe('Background tab');const before=await diag(page);await page.waitForTimeout(700);const after=await diag(page);expect(after.frames).toBe(before.frames);
 await page.evaluate(()=>{delete (document as any).hidden;document.dispatchEvent(new Event('visibilitychange'))});await expect.poll(async()=>(await diag(page)).status).toBe('Running');
 await writeFile('docs/evidence/static-silver/lab-regression/controlled-visibility.json',JSON.stringify({method:'Controlled Page Visibility API input, document.hidden temporarily overridden in the test only; NOT a native background-tab measurement',before,after,resumed:await diag(page)},null,2));
});
test('touch emulation can switch presets and inspect the original card without drawing',async({browser})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});const p=await context.newPage();try{await p.goto('/design-lab');await expect.poll(async()=>(await diag(p)).backend).not.toBe('Initializing');await p.getByRole('button',{name:/Astral Abyss/}).tap();await expect(p.getByRole('button',{name:/Astral Abyss/})).toHaveAttribute('aria-pressed','true');await p.getByRole('button',{name:'Show The Star',exact:true}).tap();await expect(p.getByAltText('The Star — original Rider–Waite–Smith artwork')).toBeVisible();expect(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await writeFile('docs/evidence/static-silver/lab-regression/touch-emulation.json',JSON.stringify({method:'Chromium touch/isMobile/DPR2 emulation, not physical phone',viewport:await p.evaluate(()=>({innerWidth,innerHeight,dpr:devicePixelRatio,touchPoints:navigator.maxTouchPoints})),diagnostics:await diag(p)},null,2))}finally{await context.close()}
});
test('paused Canvas fallback still updates edited field parameters',async({browser})=>{
 const context=await browser.newContext({viewport:{width:1440,height:900}});await context.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(this:HTMLCanvasElement,type:string,...args:unknown[]){return type==='webgl'?null:original.apply(this,[type,...args] as any)} as typeof original});const p=await context.newPage();try{await p.goto('/design-lab');await expect.poll(async()=>(await diag(p)).backend).toContain('Canvas 2D');await p.getByRole('button',{name:'Pause animation'}).click();await expect.poll(async()=>(await diag(p)).status).toBe('Paused');await p.locator('summary').filter({hasText:/^Dark matter/}).click();const layer=p.locator('.field-canvas').nth(1);const before=await layer.screenshot();await p.getByRole('spinbutton',{name:'Dark matter density',exact:true}).fill('1');await p.waitForTimeout(100);const after=await layer.screenshot();expect(before.equals(after)).toBe(false)}finally{await context.close()}
});
