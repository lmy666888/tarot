import major from './cards-major.json' with {type:'json'};
import airFire from './cards-air-fire.json' with {type:'json'};
import waterEarth from './cards-water-earth.json' with {type:'json'};
import type {TarotCard} from '../types/tarot.ts';
export const cards=[...major,...airFire,...waterEarth] as TarotCard[];
export const cardById=new Map(cards.map(c=>[c.id,c]));
export function getCard(id:string):TarotCard{const card=cardById.get(id);if(!card)throw new RangeError('Unknown tarot card');return card}
