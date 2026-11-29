import { expect, type Page } from '@playwright/test';
export const viewports = [{width:1920,height:1080},{width:1440,height:900},{width:1280,height:720},{width:768,height:1024},{width:390,height:844}];
export async function metrics(page:Page, requested:{width:number;height:number}, screenshot:Buffer) {
 const actual=await page.evaluate(()=>({innerWidth,innerHeight,clientWidth:document.documentElement.clientWidth,clientHeight:document.documentElement.clientHeight,dpr:devicePixelRatio,visualViewport:visualViewport?{width:visualViewport.width,height:visualViewport.height,scale:visualViewport.scale}:null}));
 const pixelWidth=screenshot.readUInt32BE(16),pixelHeight=screenshot.readUInt32BE(20);
 expect(actual.innerWidth).toBe(requested.width);expect(actual.innerHeight).toBe(requested.height);expect(actual.dpr).toBe(1);expect(actual.visualViewport?.scale).toBe(1);
 expect(pixelWidth).toBe(requested.width);expect(pixelHeight).toBe(requested.height);
 return {requested,...actual,screenshot:{pixelWidth,pixelHeight}};
}
