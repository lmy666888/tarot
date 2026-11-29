'use client';
import {useState,type CSSProperties} from 'react';
import {cardMeta,imageFor} from '../../data/card-index';
import type {Orientation} from '../../types/tarot';
import {useProduct} from './ProductProvider';
export function TarotCard({cardId,orientation='upright',back=false,size='standard',className='',eager=false}:{cardId?:string;orientation?:Orientation;back?:boolean;size?:'thumbnail'|'standard'|'detail';className?:string;eager?:boolean}){
 const {locale,t}=useProduct();const meta=cardId?cardMeta(cardId):undefined;const [failed,setFailed]=useState(false),[retry,setRetry]=useState(0);const src=back?imageFor('card-back',size):imageFor(cardId??'major-00',size);
 return <div className={`tarot-material ${className} ${back?'is-back':''}`} data-card-id={cardId} data-orientation={orientation} style={{'--art-ratio':meta?meta.width/meta.height:1116/1915} as CSSProperties}><div className="card-edge"/><div className="card-paper"><img key={`${src}-${retry}`} src={src} alt={back?t('Original ivory and gold card back','原始象牙白与金色卡背'):`${meta?.name[locale]??cardId} · ${orientation==='reversed'?t('Reversed','逆位'):t('Upright','正位')}`} loading={eager?'eager':'lazy'} decoding="async" onError={()=>setFailed(true)} onLoad={()=>setFailed(false)} style={{transform:!back&&orientation==='reversed'?'rotate(180deg)':undefined,opacity:failed?0:1}}/>{failed&&<div className="image-error"><span>{t('The original image could not load.','原始牌面暂时无法载入。')}</span><button onClick={()=>{setFailed(false);setRetry(r=>r+1)}}>{t('Retry image','重试图片')}</button></div>}</div><div className="material-sheen" aria-hidden="true"/></div>
}
