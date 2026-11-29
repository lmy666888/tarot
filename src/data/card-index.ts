import metadata from './card-metadata.json' with {type:'json'};
import type {Suit} from '../types/tarot.ts';
export const cardIndex=metadata as {id:string;name:{en:string;zh:string};suit:Suit;rank:number;width:number;height:number;originalFilename:string;optimizedPath:string}[];
export const cardMeta=(id:string)=>cardIndex.find(c=>c.id===id);
export const imageFor=(id:string,size:'thumbnail'|'standard'|'detail'='standard')=>`/assets/variants/${id}/${size}.webp`;
