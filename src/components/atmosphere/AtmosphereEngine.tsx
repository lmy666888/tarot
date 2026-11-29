'use client';
import {useRef,useEffect,type CSSProperties} from 'react';
import {FieldRenderer} from '../../engines/atmosphere/field.ts';
import {ParticleRenderer} from '../../engines/atmosphere/particles.ts';
import type {AtmosphereConfig} from '../../config/atmosphere.defaults.ts';
import {OriginalBackground,DepthLayer,SacredGeometry,LightingLayer,VignetteLayer} from './Layers';
export type Diagnostics={fps:number|null;frameTime:number|null;particles:number;stars:number;dust:number;backend:string;dpr:number;renderDpr:number;width:number;height:number;status:string;frames:number};
export const EMPTY_DIAGNOSTICS:Diagnostics={fps:null,frameTime:null,particles:0,stars:0,dust:0,backend:'Initializing',dpr:1,renderDpr:1,width:0,height:0,status:'Initializing',frames:0};
export function AtmosphereEngine({config,paused,reducedMotion,onDiagnostics}:{config:AtmosphereConfig;paused:boolean;reducedMotion?:boolean;onDiagnostics:(value:Diagnostics)=>void}){
 const host=useRef<HTMLDivElement>(null),field=useRef<HTMLCanvasElement>(null),fallback=useRef<HTMLCanvasElement>(null),particles=useRef<HTMLCanvasElement>(null);
 const current=useRef({config,paused,reducedMotion,onDiagnostics});current.current={config,paused,reducedMotion,onDiagnostics};const invalidate=useRef<()=>void>(()=>{});
 useEffect(()=>{
  if(!host.current||!field.current||!fallback.current||!particles.current)return;
  let backend='Initializing';let lastDiagnostics:Diagnostics=EMPTY_DIAGNOSTICS;const f=new FieldRenderer(field.current,fallback.current,value=>{backend=value});const p=new ParticleRenderer(particles.current);if(!p.ctx)backend+=' / no particle Canvas';
  const root=host.current;const media=matchMedia('(prefers-reduced-motion: reduce)');let alive=true,raf=0,last=0,time=0,lastReport=0,frames=0,sampleFrames=0,sampleStart=0,x=0,y=0,targetX=0,targetY=0,width=1,height=1,dpr=1;
  const reduce=()=>current.current.reducedMotion??media.matches;
  const state=()=>document.hidden?'Background tab':current.current.paused?'Paused':reduce()?'Reduced motion':'Running';
  const moving=()=>alive&&!document.hidden&&!current.current.paused&&!reduce();
  const tick=(now:number)=>{
   raf=0;if(!alive)return;if(moving()&&last&&now-last<15.7){raf=requestAnimationFrame(tick);return}const dt=last?Math.min((now-last)/1000,.05):0;last=now;if(moving())time+=dt;const c=current.current.config;
   f.render(c,time);const budget=p.render(c,time,reduce());
   const smooth=1-Math.pow(1-c.parallax.smoothing,Math.max(.1,dt*60));const enabled=c.parallax.enabled&&moving();x+=(enabled?targetX-x:-x)*smooth;y+=(enabled?targetY-y:-y)*smooth;
   root.querySelectorAll<HTMLElement>('.atmospheric-depth').forEach(layer=>{const depth=Number(layer.dataset.depth)*c.parallax.depthIntensity;layer.style.transform=`translate3d(${x*c.parallax.strength*depth}px,${y*c.parallax.strength*depth}px,0)`});
   const geo=root.querySelector<SVGElement>('.sacred-geometry');if(geo)geo.style.transform=`rotate(${time*c.geometry.rotationSpeed*2}deg)`;
   frames++;sampleFrames++;if(!sampleStart)sampleStart=now;const elapsed=now-sampleStart;
   if(now-lastReport>800||!moving()){
    lastDiagnostics={fps:moving()&&elapsed>400?+(sampleFrames*1000/elapsed).toFixed(1):null,frameTime:moving()&&elapsed>400?+(elapsed/sampleFrames).toFixed(2):null,...budget,particles:budget.stars+budget.dust,backend,dpr:devicePixelRatio,renderDpr:dpr,width:Math.round(width),height:Math.round(height),status:state(),frames};current.current.onDiagnostics(lastDiagnostics);lastReport=now;sampleFrames=0;sampleStart=now;
   }
   if(moving())raf=requestAnimationFrame(tick);else last=0;
  };
  const request=()=>{if(!alive)return;if(!raf)raf=requestAnimationFrame(tick)};invalidate.current=request;
  const resize=()=>{const rect=root.getBoundingClientRect();width=rect.width;height=rect.height;dpr=Math.min(devicePixelRatio,width<600?1.25:1.5);f.resize(width,height);p.resize(width,height,dpr);request()};
  const visibility=()=>{if(raf)cancelAnimationFrame(raf);raf=0;last=0;sampleFrames=0;sampleStart=0;if(document.hidden){lastDiagnostics={...lastDiagnostics,status:state(),fps:null,frameTime:null};current.current.onDiagnostics(lastDiagnostics)}else request()};
  const pointer=(e:PointerEvent)=>{if(e.pointerType==='touch')return;const r=root.getBoundingClientRect();targetX=((e.clientX-r.left)/r.width-.5)*2;targetY=((e.clientY-r.top)/r.height-.5)*2};const leave=()=>{targetX=0;targetY=0};
  const observer=new ResizeObserver(resize);observer.observe(root);window.addEventListener('pointermove',pointer,{passive:true});document.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',visibility);media.addEventListener('change',visibility);field.current.addEventListener('webglcontextlost',request);field.current.addEventListener('webglcontextrestored',request);resize();
  const element=field.current;
  return()=>{alive=false;invalidate.current=()=>{};if(raf)cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener('pointermove',pointer);document.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',visibility);media.removeEventListener('change',visibility);element.removeEventListener('webglcontextlost',request);element.removeEventListener('webglcontextrestored',request);f.destroy();p.destroy();};
 },[]);
 useEffect(()=>{invalidate.current()},[config,paused,reducedMotion]);
 return <div className="atmosphere" ref={host} aria-hidden="true" data-testid="atmosphere" style={{filter:config.lighting.enabled?`brightness(${config.lighting.ambient}) contrast(${config.lighting.contrast})`:undefined} as CSSProperties}>
 <OriginalBackground config={config}/><DepthLayer config={config}/><canvas ref={field} className="field-canvas atmospheric-depth" data-depth=".45" data-testid="field-webgl"/><canvas ref={fallback} className="field-canvas atmospheric-depth" data-depth=".45"/><canvas ref={particles} className="particle-canvas atmospheric-depth" data-depth=".7"/><SacredGeometry config={config}/><LightingLayer config={config}/><VignetteLayer config={config}/>
 </div>
}
