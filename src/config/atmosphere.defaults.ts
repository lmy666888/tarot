export const VERSION = 1 as const;
// Numeric schema drives both validation and actual rendering controls.
export const schema = {
 background:{enabled:true,opacity:[.78,0,1,.01],scale:[1, .7,1.8,.01],positionX:[50,0,100,1],positionY:[50,0,100,1],brightness:[.26,.05,1.5,.01],contrast:[1.3,.5,2.5,.01]},
 depth:{enabled:true,intensity:[.3,0,1,.01]},
 darkMatter:{enabled:true,density:[.58,0,1,.01],opacity:[.8,0,1,.01],flowSpeed:[.16,0,1,.01],spatialScale:[2.1,.4,6,.05],turbulence:[.65,0,2,.01],color:'#11141e'},
 nebula:{enabled:true,opacity:[.24,0,1,.01],intensity:[.7,0,2,.01],motionSpeed:[.12,0,1,.01],color:'#304454'},
 starfield:{enabled:true,count:[110,0,500,1],size:[.8,.2,3,.05],brightness:[.65,0,1,.01],twinkle:[.2,0,1,.01]},
 goldenDust:{enabled:true,count:[50,0,200,1],size:[1.1,.2,4,.05],speed:[.22,0,1,.01],glow:[.4,0,2,.01],depthVariation:[.8,0,1,.01]},
 geometry:{enabled:true,scale:[.88,.3,1.6,.01],opacity:[.3,0,1,.01],rotationSpeed:[.12,-1,1,.01],lineBrightness:[.7,0,2,.01]},
 parallax:{enabled:true,strength:[10,0,30,1],smoothing:[.07,.01,.3,.01],depthIntensity:[.8,0,2,.01]},
 lighting:{enabled:true,ambient:[.95,.3,1.5,.01],goldGlow:[.18,0,1,.01],contrast:[1.1,.6,1.8,.01],shadow:[.35,0,.85,.01]},
 vignette:{enabled:true,intensity:[.65,0,1,.01]},
} as const;
type ConfigFromSchema<T> = {-readonly [K in keyof T]:T[K] extends readonly number[]?number:T[K] extends boolean?boolean:string};
export type AtmosphereConfig = {-readonly [K in keyof typeof schema]:ConfigFromSchema<(typeof schema)[K]>};
export type ConfigFile={version:typeof VERSION;preset:string;config:AtmosphereConfig};
export function defaults():AtmosphereConfig {
 return Object.fromEntries(Object.entries(schema).map(([group,fields])=>[group,Object.fromEntries(Object.entries(fields).map(([key,value])=>[key,Array.isArray(value)?value[0]:value]))])) as AtmosphereConfig;
}
export function validateConfig(input:unknown):ConfigFile {
 if(!input||typeof input!=='object'||Array.isArray(input))throw new Error('Configuration must be an object.');
 const file=input as Record<string,unknown>;
 if(file.version!==VERSION)throw new Error('Unsupported configuration version. Expected version 1.');
 if(typeof file.preset!=='string'||file.preset.length>80)throw new Error('Invalid preset name.');
 const config=file.config;if(!config||typeof config!=='object'||Array.isArray(config))throw new Error('Missing configuration.');
 for(const [group,fields] of Object.entries(schema)){
  const values=(config as Record<string,unknown>)[group];if(!values||typeof values!=='object'||Array.isArray(values))throw new Error(`Missing layer: ${group}`);
  const record=values as Record<string,unknown>;
  for(const [key,rule] of Object.entries(fields)){
   const value=record[key];const path=`${group}.${key}`;
   if(Array.isArray(rule)){if(typeof value!=='number'||!Number.isFinite(value)||value<rule[1]||value>rule[2])throw new Error(`${path} is outside its allowed range.`);if(key==='count'&&!Number.isInteger(value))throw new Error(`${path} must be an integer.`)}
   else if(typeof rule==='boolean'){if(typeof value!=='boolean')throw new Error(`${path} must be true or false.`)}
   else if(typeof value!=='string'||!/^#[0-9a-fA-F]{6}$/.test(value))throw new Error(`${path} must be a six-digit hex color.`);
  }
  if(Object.keys(record).some(key=>!(key in fields)))throw new Error(`Unknown parameter in ${group}.`);
 }
 if(Object.keys(config).some(key=>!(key in schema)))throw new Error('Unknown configuration layer.');
 if(Object.keys(file).some(key=>!['version','preset','config'].includes(key)))throw new Error('Unknown configuration field.');
 return {version:VERSION,preset:file.preset,config:structuredClone(config) as AtmosphereConfig};
}
export const STORAGE_KEY='tarot.atmosphere.v1';
export function serialize(config:AtmosphereConfig,preset:string){return JSON.stringify(validateConfig({version:VERSION,preset,config}),null,2)}
export function particleBudget(config:AtmosphereConfig,width:number,reduced:boolean){const factor=reduced?0:width<600?.38:width<900?.65:1;return {stars:config.starfield.enabled?Math.round(config.starfield.count*factor):0,dust:config.goldenDust.enabled?Math.round(config.goldenDust.count*factor):0}}
