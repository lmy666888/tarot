import {chromium,expect} from '@playwright/test';
import {writeFile,rename,mkdir} from 'node:fs/promises';
const out='docs/evidence/m11';await mkdir(out,{recursive:true});const results=[];
async function read(page){return JSON.parse(await page.locator('#current-diagnostics').textContent())}
for(const headless of [true,false]){
 const browser=await chromium.launch({headless});
 for(const size of [{width:1440,height:900},{width:390,height:844}]){
  const context=await browser.newContext({viewport:size,deviceScaleFactor:size.width===390?2:1});const page=await context.newPage();await page.goto('http://127.0.0.1:4317/design-lab');await page.waitForTimeout(1300);
  for(const [id,name] of [['gothic','Gothic Sanctuary'],['astral','Astral Abyss'],['golden','Golden Arcana']]){
   await page.bringToFront();const target=page.getByRole('button',{name:new RegExp(name)});await target.click();if(await target.getAttribute('aria-pressed')!=='true')await target.click();await expect(target).toHaveAttribute('aria-pressed','true');await expect.poll(async()=>JSON.parse(await page.locator('#current-configuration').textContent()).preset).toBe(id);await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(1000);const samples=[];for(let i=0;i<3;i++){await page.waitForTimeout(850);samples.push(await read(page))}
   results.push({environment:headless?'Headless Chromium':'Headed Chromium',device:size.width===390?'Emulated mobile CSS viewport, DPR 2; not a physical phone':'macOS desktop viewport',viewport:size,browserVersion:browser.version(),preset:id,samples});
  }

  await context.close();
 }
 await browser.close();
}
await writeFile(`${out}/performance.json`,JSON.stringify({method:'Sequential quiet run; verified actual selected preset; 3 diagnostic samples per preset after settling; FPS and frame time are rendered frame cadence on rAF, capped near 60, not GPU timers. Native macOS arm64; headed vs headless distinguished. No physical phone/heap/GPU timings.',results},null,2));
const browser=await chromium.launch({headless:true});const context=await browser.newContext({viewport:{width:1280,height:900},deviceScaleFactor:1,recordVideo:{dir:'work/video',size:{width:1280,height:900}}});const page=await context.newPage();await page.goto('http://127.0.0.1:4317/design-lab');await page.waitForTimeout(1500);await page.getByRole('button',{name:'Background only',exact:true}).click();await page.waitForTimeout(2000);
await page.getByRole('button',{name:/Astral Abyss/}).click();await page.waitForTimeout(2500);await page.locator('summary').filter({hasText:/^Dark matter/}).click();await page.getByRole('spinbutton',{name:'Dark matter turbulence',exact:true}).fill('1.45');await page.waitForTimeout(2000);await page.getByRole('button',{name:'Clean preview',exact:true}).click();await page.waitForTimeout(3500);await page.getByRole('button',{name:/Exit clean preview/}).click();await page.getByRole('button',{name:/Golden Arcana/}).click();await page.getByRole('button',{name:'Card preview',exact:true}).click();await page.waitForTimeout(2000);await page.getByRole('button',{name:'Pause animation',exact:true}).click();await page.waitForTimeout(900);await page.getByRole('button',{name:'Resume animation',exact:true}).click();await page.waitForTimeout(1700);const video=page.video();await context.close();await video.saveAs(`${out}/atmosphere-live-demo.webm`);await browser.close();console.log('Saved headed/headless desktop/mobile performance and actual browser recording. Background verification is a separate script.');
