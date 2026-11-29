import {particleBudget,type AtmosphereConfig} from '../../config/atmosphere.defaults.ts';
const seed=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
export class ParticleRenderer {
 ctx:CanvasRenderingContext2D|null;width=1;height=1;
 constructor(public canvas:HTMLCanvasElement){this.ctx=canvas.getContext('2d')}
 resize(width:number,height:number,dpr:number){this.width=width;this.height=height;this.canvas.width=Math.round(width*dpr);this.canvas.height=Math.round(height*dpr);this.ctx?.setTransform(dpr,0,0,dpr,0,0)}
 render(c:AtmosphereConfig,t:number,reduced:boolean){const ctx=this.ctx,budget=particleBudget(c,this.width,reduced);if(!ctx)return{stars:0,dust:0};ctx.clearRect(0,0,this.width,this.height);
  for(let i=0;i<budget.stars;i++){const x=seed(i*7+1)*this.width,y=seed(i*7+2)*this.height;const alpha=c.starfield.brightness*(.3+seed(i*7+3)*.65)*(1-c.starfield.twinkle*.45+Math.sin(t*(.12+seed(i*7+4)*.4)+i)*c.starfield.twinkle*.35);const r=c.starfield.size*(.35+seed(i*7+5)*.7);ctx.fillStyle=`rgba(216,221,231,${alpha})`;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();if(i%29===0){ctx.fillRect(x-r*3,y-.25,r*6,.5);ctx.fillRect(x-.25,y-r*3,.5,r*6)}}
  for(let i=0;i<budget.dust;i++){const depth=.25+seed(i*11+9)*c.goldenDust.depthVariation;const phase=i*2.399;const speed=c.goldenDust.speed*(.08+seed(i*11+2)*.18);const x=seed(i*11+3)*this.width+Math.sin(t*speed+phase)*25*depth;const y=seed(i*11+4)*this.height+Math.cos(t*speed*.63+phase)*18*depth;const r=c.goldenDust.size*(.35+depth*.65);const a=(.25+depth*.4)*(.85+.15*Math.sin(t*.6+phase));
   if(c.goldenDust.glow>0){const glow=ctx.createRadialGradient(x,y,0,x,y,r*(3+c.goldenDust.glow*4));glow.addColorStop(0,`rgba(226,190,117,${a*.28*c.goldenDust.glow})`);glow.addColorStop(1,'rgba(226,190,117,0)');ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y,r*(3+c.goldenDust.glow*4),0,Math.PI*2);ctx.fill()}
   ctx.fillStyle=`rgba(219,184,113,${a})`;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }return budget;
 }
 destroy(){this.ctx?.clearRect(0,0,this.width,this.height);this.ctx=null}
}
