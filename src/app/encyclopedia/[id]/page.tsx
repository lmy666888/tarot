import {notFound} from 'next/navigation';
import {cards,getCard} from '../../../data/cards';
import CardDetail from '../../../components/product/CardDetail';
export function generateStaticParams(){return cards.map(c=>({id:c.id}))}
export default async function Page({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{orientation?:string}>}){const {id}=await params;const index=cards.findIndex(c=>c.id===id);if(index<0)notFound();const {orientation}=await searchParams;return <CardDetail card={getCard(id)} previous={cards[(index+cards.length-1)%cards.length].id} next={cards[(index+1)%cards.length].id} initialOrientation={orientation==='reversed'?'reversed':'upright'}/>}
