import {CARD_IDS} from '../../engines/tarot/drawing.ts';
import {getSpread} from '../../data/spreads.ts';
import type {ProductStore,ReadingSession,InterpretationResult,Preferences} from '../../types/tarot.ts';
export const PRODUCT_KEY='tarot.product.v1';
export const DEFAULT_PREFERENCES:Preferences={locale:'en',animations:true,motion:'system',pauseBackground:false};
export const emptyStore=():ProductStore=>({version:1,preferences:{...DEFAULT_PREFERENCES},active:null,daily:{},history:[],favorites:[]});
const ids=new Set(CARD_IDS);const obj=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);const text=(v:unknown,max=10000):v is string=>typeof v==='string'&&v.length<=max;const orientation=(v:unknown)=>v==='upright'||v==='reversed';
const strings=(v:unknown,max=20)=>Array.isArray(v)&&v.length<=max&&v.every(x=>text(x,2000));
function validInterpretation(v:unknown,s:ReadingSession):v is InterpretationResult{return obj(v)&&v.provider==='local-symbolic-v1'&&text(v.summary)&&text(v.topicNote)&&text(v.contrasts)&&text(v.guidance)&&strings(v.sharedThemes)&&strings(v.questions)&&Array.isArray(v.individual)&&v.individual.length===s.cards.length&&v.individual.every((item,i)=>obj(item)&&item.cardId===s.cards[i].cardId&&item.orientation===s.cards[i].orientation&&item.positionId===s.cards[i].positionId&&text(item.text))}
export function isSession(value:unknown):value is ReadingSession{
 if(!obj(value)||value.version!==1||!text(value.id,100)||!value.id||!text(value.spreadId,80)||!getSpread(value.spreadId)||!text(value.question,500)||!['en','zh'].includes(value.locale as string)||!text(value.createdAt,100)||!Number.isFinite(Date.parse(value.createdAt))||!text(value.localDate,10)||!/^\d{4}-\d{2}-\d{2}$/.test(value.localDate))return false;
 const states=['idle','selecting-spread','setting-intention','shuffling','selecting-cards','revealing','revealed','interpreting','completed','cancelled','error'];if(!states.includes(value.status as string)||!Array.isArray(value.deck)||value.deck.length!==78||!value.deck.every(c=>obj(c)&&ids.has(c.cardId as string)&&orientation(c.orientation))||new Set(value.deck.map(c=>c.cardId)).size!==78)return false;
 const spread=getSpread(value.spreadId)!;if(!Array.isArray(value.cards)||value.cards.length>spread.positions.length||!Array.isArray(value.selectedIndices)||value.selectedIndices.length!==value.cards.length||!value.selectedIndices.every(i=>Number.isInteger(i)&&i>=0&&i<78)||new Set(value.selectedIndices).size!==value.selectedIndices.length||!Number.isInteger(value.revealedCount)||(value.revealedCount as number)<0||(value.revealedCount as number)>value.cards.length)return false;
 if(!value.cards.every((card,i)=>obj(card)&&card.deckIndex===(value.selectedIndices as number[])[i]&&card.cardId===(value.deck as {cardId:string}[])[card.deckIndex as number].cardId&&card.orientation===(value.deck as {orientation:string}[])[card.deckIndex as number].orientation&&card.positionId===spread.positions[i].id&&text(card.drawnAt,100)&&Number.isFinite(Date.parse(card.drawnAt))))return false;
 if(['completed','interpreting'].includes(value.status as string)&&(value.cards.length!==spread.positions.length||value.revealedCount!==value.cards.length))return false;
 if(value.interpretations!==undefined){if(!obj(value.interpretations)||!validInterpretation(value.interpretations.en,value as ReadingSession)||!validInterpretation(value.interpretations.zh,value as ReadingSession))return false}
 if(value.status==='completed'&&!value.interpretations)return false;
 return true;
}
export function validateStore(value:unknown):ProductStore{
 if(!obj(value)||value.version!==1||!obj(value.preferences))throw new Error('version');const prefs=value.preferences;
 if(!['en','zh'].includes(prefs.locale as string)||typeof prefs.animations!=='boolean'||!['system','reduce','full'].includes(prefs.motion as string)||typeof prefs.pauseBackground!=='boolean')throw new Error('preferences');
 if(value.active!==null&&!isSession(value.active))throw new Error('session');
 if(!obj(value.daily)||Object.keys(value.daily).length>1000||!Object.entries(value.daily).every(([key,s])=>isSession(s)&&s.spreadId==='daily'&&s.localDate===key))throw new Error('daily');
 if(!Array.isArray(value.history)||value.history.length>500||!value.history.every(s=>isSession(s)&&s.status==='completed')||new Set(value.history.map(s=>s.id)).size!==value.history.length)throw new Error('history');
 if(!Array.isArray(value.favorites)||value.favorites.length>78||!value.favorites.every(id=>ids.has(id))||new Set(value.favorites).size!==value.favorites.length)throw new Error('favorites');
 return structuredClone(value) as ProductStore;
}
export type StorageLike=Pick<Storage,'getItem'|'setItem'|'removeItem'>;
export function loadStore(storage:StorageLike){
 try{const raw=storage.getItem(PRODUCT_KEY);if(raw===null)return{data:emptyStore(),issue:null,protected:false};if(raw.length>10000000)throw new Error('size');return{data:validateStore(JSON.parse(raw)),issue:null,protected:false}}
 catch(error){return {data:emptyStore(),issue:error instanceof SyntaxError||error instanceof Error&&['version','preferences','session','daily','history','favorites','size'].includes(error.message)?'corrupt':'unavailable',protected:true}}
}
export function writeStore(storage:StorageLike,data:ProductStore):boolean{try{storage.setItem(PRODUCT_KEY,JSON.stringify(validateStore(data)));return true}catch{return false}}
