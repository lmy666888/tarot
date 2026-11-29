import {defaults,type AtmosphereConfig} from './atmosphere.defaults.ts';
const a=defaults();
const b=defaults();b.background.brightness=.21;b.background.opacity=.82;b.darkMatter.density=.8;b.darkMatter.turbulence=1.1;b.darkMatter.opacity=.84;b.darkMatter.color='#080e20';b.nebula.opacity=.48;b.nebula.color='#294b6c';b.nebula.intensity=1.15;b.goldenDust.count=80;b.starfield.count=210;b.geometry.opacity=.18;b.geometry.scale=1.04;b.lighting.goldGlow=.1;
const c=defaults();c.background.brightness=.32;c.background.contrast=1.48;c.nebula.color='#624b28';c.nebula.opacity=.26;c.darkMatter.opacity=.64;c.darkMatter.color='#18130f';c.geometry.opacity=.57;c.geometry.lineBrightness=1.15;c.goldenDust.count=90;c.goldenDust.glow=.8;c.geometry.scale=.94;c.lighting.goldGlow=.34;c.starfield.count=70;
export const presets:{id:string;name:string;subtitle:string;description:string;config:AtmosphereConfig}[]=[
{id:'gothic',name:'Gothic Sanctuary',subtitle:'OBSIDIAN · SILENCE · ANTIQUE GOLD',description:'A quiet sanctuary. Restrained light, ancient texture and deep shadows.',config:a},
{id:'astral',name:'Astral Abyss',subtitle:'DEEP BLUE · FLOW · DISTANT STARS',description:'A slow celestial current. Blue-black vapor and distant fields of starlight.',config:b},
{id:'golden',name:'Golden Arcana',subtitle:'GILT · ORBITS · SACRED GEOMETRY',description:'An illuminated observatory. Warm metal, fine orbits and drifting gold.',config:c},
];
export const getPreset=(id:string)=>presets.find(p=>p.id===id)??presets[0];
