import type {CSSProperties} from 'react';
import type {Suit} from '../../types/tarot';
export const ELEMENTAL_THEMES:Record<Suit,{name:{en:string;zh:string};primary:string;secondary:string;shape:string}>= {
 major:{name:{en:'Cosmic · Fate',zh:'宇宙 · 命运'},primary:'#bc9ee2',secondary:'#e5cd91',shape:'cosmic'},
 swords:{name:{en:'Air · Clarity',zh:'风 · 清明'},primary:'#bdd7e9',secondary:'#789eae',shape:'air'},
 wands:{name:{en:'Fire · Will',zh:'火 · 意志'},primary:'#c77545',secondary:'#ecbc6c',shape:'fire'},
 cups:{name:{en:'Water · Feeling',zh:'水 · 感受'},primary:'#78aeca',secondary:'#d2e2f2',shape:'water'},
 pentacles:{name:{en:'Earth · Grounding',zh:'土 · 根基'},primary:'#789b77',secondary:'#bc9a59',shape:'earth'},
};
export function ElementalEffect({suit}:{suit:Suit}){const theme=ELEMENTAL_THEMES[suit];return <div className={`elemental-effect element-${theme.shape}`} data-element={suit} aria-hidden="true" style={{'--element':theme.primary,'--element-secondary':theme.secondary} as CSSProperties}><svg className="element-seal" viewBox="0 0 600 600" fill="none"><circle cx="300" cy="300" r="265"/><circle cx="300" cy="300" r="248" strokeDasharray="2 10"/><path d={suit==='pentacles'?'M300 70L520 300L300 530L80 300ZM300 150L440 300L300 450L160 300Z':suit==='swords'?'M300 75L315 300L300 525L285 300ZM80 300H520':suit==='cups'?'M200 190Q300 120 400 190L365 310Q300 390 235 310ZM300 365V450M240 450H360':suit==='wands'?'M300 100Q430 240 350 330Q440 300 410 430Q300 510 210 430Q130 310 260 230Q220 350 300 350Q345 280 300 100Z':'M300 65L504 418H96ZM300 535L96 182H504Z'}/></svg>{[0,1,2].map(i=><span key={i} className="element-wave" style={{'--i':i} as CSSProperties}/>)}{Array.from({length:22},(_,i)=><i className="element-mote" key={i} style={{'--i':i,'--x':`${(i*47)%100}%`,'--y':`${(i*31+17)%100}%`,'--delay':`${i*.067}s`} as CSSProperties}/>)}</div>}
