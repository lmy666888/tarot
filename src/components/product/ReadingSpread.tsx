'use client';
import Link from 'next/link';
import type {ReadingSession} from '../../types/tarot';
import {getSpread} from '../../data/spreads';
import {cardMeta} from '../../data/card-index';
import {TarotCard} from './TarotCard';
import {useProduct} from './ProductProvider';
export function ReadingSpread({session,links=false}:{session:ReadingSession;links?:boolean}){const {locale,t}=useProduct();const spread=getSpread(session.spreadId)!;return <div className={`reading-spread spread-${spread.positions.length}`}>{spread.positions.map((position,i)=>{const drawn=session.cards[i],meta=drawn?cardMeta(drawn.cardId):undefined;const visible=drawn&&i<session.revealedCount;return <figure key={position.id}><span className="spread-position">{position.name[locale]}</span>{visible?<TarotCard cardId={drawn.cardId} orientation={drawn.orientation}/>:<div className="spread-unrevealed" aria-label={t('Not yet revealed','尚未揭晓')}><span>{['I','II','III'][i]}</span></div>}<figcaption>{visible?<>{links?<Link href={`/encyclopedia/${drawn.cardId}?orientation=${drawn.orientation}`}>{meta?.name[locale]}</Link>:<strong>{meta?.name[locale]}</strong>}<small>{drawn.orientation==='upright'?t('Upright','正位'):t('Reversed','逆位')}</small></>:<span>{t('Waiting to be revealed','等待揭晓')}</span>}</figcaption></figure>})}</div>}
