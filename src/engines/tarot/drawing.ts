import type {HiddenCard,ReadingSession,Locale,ReadingState,DrawnCard} from '../../types/tarot.ts';
import {getSpread} from '../../data/spreads.ts';
export const CARD_IDS=Object.freeze([...Array.from({length:22},(_,i)=>`major-${String(i).padStart(2,'0')}`),...(['swords','wands','cups','pentacles'] as const).flatMap(s=>Array.from({length:14},(_,i)=>`${s}-${String(i+1).padStart(2,'0')}`))]);
export type RandomUint32=()=>number;
export const cryptoUint32:RandomUint32=()=>globalThis.crypto.getRandomValues(new Uint32Array(1))[0];
export function boundedInt(bound:number,source:RandomUint32=cryptoUint32):number{
 if(!Number.isSafeInteger(bound)||bound<1||bound>0x100000000)throw new RangeError('Invalid random bound');const limit=Math.floor(0x100000000/bound)*bound;let n:number;do{n=source();if(!Number.isInteger(n)||n<0||n>0xffffffff)throw new RangeError('Invalid random source')}while(n>=limit);return n%bound;
}
export function shuffledDeck(source:RandomUint32=cryptoUint32):readonly HiddenCard[]{
 const ids=[...CARD_IDS];for(let i=ids.length-1;i>0;i--){const j=boundedInt(i+1,source);[ids[i],ids[j]]=[ids[j],ids[i]]}return Object.freeze(ids.map(cardId=>Object.freeze({cardId,orientation:boundedInt(2,source)===0?'upright':'reversed'} as HiddenCard)));
}
export function localDateKey(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`}
export function createSession(spreadId:string,question:string,locale:Locale,source:RandomUint32=cryptoUint32,now=new Date()):ReadingSession{
 if(!getSpread(spreadId))throw new RangeError('Unknown spread');if(typeof question!=='string'||question.length>500)throw new RangeError('Question too long');return {version:1,id:globalThis.crypto.randomUUID(),spreadId,question:question.trim(),locale,createdAt:now.toISOString(),localDate:localDateKey(now),deck:shuffledDeck(source),cards:Object.freeze([]),selectedIndices:Object.freeze([]),revealedCount:0,status:'setting-intention'};
}
export type ReadingAction={type:'RECOVER'|'BEGIN_SETUP'|'SET_INTENTION'|'SHUFFLE'|'SHUFFLE_DONE'|'REVEAL_DONE'|'CONTINUE'|'INTERPRET'|'COMPLETE'|'CANCEL'|'RETRY'|'IMAGE_ERROR'}|{type:'SELECT';index:number;now?:string};
export function transition(session:ReadingSession,action:ReadingAction):ReadingSession{
 const spread=getSpread(session.spreadId);if(!spread)return session;
 const change=(status:ReadingState,extra:Partial<ReadingSession>={}):ReadingSession=>({...session,status,...extra});
 switch(action.type){
 case 'RECOVER':return recoverSession(session);
 case 'BEGIN_SETUP':return session.status==='idle'?change('selecting-spread'):session;
 case 'SET_INTENTION':return session.status==='selecting-spread'?change('setting-intention'):session;
 case 'SHUFFLE':return session.status==='setting-intention'?change('shuffling'):session;
 case 'SHUFFLE_DONE':return session.status==='shuffling'?change('selecting-cards'):session;
 case 'SELECT':{
  if(session.status!=='selecting-cards'||!Number.isInteger(action.index)||action.index<0||action.index>=78||session.selectedIndices.includes(action.index)||session.cards.length>=spread.positions.length)return session;
  const fixed=session.deck[action.index];const card:DrawnCard=Object.freeze({...fixed,positionId:spread.positions[session.cards.length].id,drawnAt:action.now??new Date().toISOString(),deckIndex:action.index});return change('revealing',{cards:Object.freeze([...session.cards,card]),selectedIndices:Object.freeze([...session.selectedIndices,action.index]),error:undefined});}
 case 'REVEAL_DONE':return session.status==='revealing'||(session.status==='error'&&session.cards.length>session.revealedCount)?change('revealed',{revealedCount:session.cards.length,error:undefined}):session;
 case 'CONTINUE':return session.status==='revealed'&&session.cards.length<spread.positions.length?change('selecting-cards'):session;
 case 'INTERPRET':return session.status==='revealed'&&session.cards.length===spread.positions.length&&session.revealedCount===spread.positions.length?change('interpreting'):session;
 case 'COMPLETE':return session.status==='interpreting'?change('completed'):session;
 case 'IMAGE_ERROR':return session.status==='revealing'?change('error',{error:'image'}):session;
 case 'RETRY':return session.status==='error'?change(session.error==='image'?'revealing':'revealed',{error:undefined}):session;
 case 'CANCEL':return ['completed','cancelled'].includes(session.status)?session:change('cancelled');
 default:return session;
 }
}
export function recoverSession(session:ReadingSession):ReadingSession{
 // Assigned cards survive reload; interrupted reveals settle once, never reroll/replay.
 if(session.status==='revealing'||session.status==='error')return {...session,status:'revealed',revealedCount:session.cards.length,error:undefined};
 if(session.status==='shuffling')return {...session,status:'selecting-cards'};
 if(session.status==='interpreting')return {...session,status:'revealed'};
 return session;
}
