'use client';
import Link from 'next/link';
import {useEffect,useState,useCallback} from 'react';
import {useRouter} from 'next/navigation';
import {useProduct} from './ProductProvider';
import {getSpread} from '../../data/spreads';
import {GothicHeading,GothicButton,ConfirmModal,LoadingState} from './UI';
import {TarotDeck,ShuffleDeck,type CardOrigin} from './TarotDeck';
import {CardRevelation} from './CardRevelation';
import {ReadingSpread} from './ReadingSpread';
import {TarotCard} from './TarotCard';
export default function ReadingSessionPage(){const {data,ready,t,locale,dispatch,complete}=useProduct();const router=useRouter();const session=data.active;const [cancel,setCancel]=useState(false),[origin,setOrigin]=useState<CardOrigin>({x:0,y:160});
 useEffect(()=>{dispatch({type:'RECOVER'})},[dispatch]);
 const shuffleDone=useCallback(()=>dispatch({type:'SHUFFLE_DONE'}),[dispatch]);const revealDone=useCallback(()=>dispatch({type:'REVEAL_DONE'}),[dispatch]);const imageError=useCallback(()=>dispatch({type:'IMAGE_ERROR'}),[dispatch]);
 useEffect(()=>{if(session?.status==='completed')router.replace(`/reading/result?id=${session.id}`)},[session?.status,session?.id,router]);
 if(!ready)return <LoadingState/>;if(!session)return <div className="empty-state"><GothicHeading>{t('A place to begin','从这里开始')}</GothicHeading><p>{t('Choose a reading before opening the deck.','请先选择占卜类型，再展开牌组。')}</p><Link href="/reading" className="gothic-button">{t('Choose a reading','选择占卜')}</Link></div>;
 const spread=getSpread(session.spreadId)!;const pending=session.cards[session.cards.length-1];
 return <div className={`page-width ritual-page status-${session.status}`}><GothicHeading eyebrow={t('THE RITUAL','占卜仪式')}>{spread.name[locale]}</GothicHeading>{session.question&&<p className="ritual-question">“{session.question}”</p>}
 {session.status==='setting-intention'&&<section className="deck-at-rest"><div className="stacked-deck"><TarotCard back eager/><i/><i/><i/></div><p>{t('Take a breath. Let the question rest, then shuffle.','深呼吸，让问题安放片刻，然后洗牌。')}</p><GothicButton onClick={()=>dispatch({type:'SHUFFLE'})}>{t('Shuffle the deck','开始洗牌')}</GothicButton></section>}
 {session.status==='shuffling'&&<ShuffleDeck onDone={shuffleDone}/>}
 {session.status==='selecting-cards'&&<><p className="selection-instruction" role="status">{t(`Choose card ${session.cards.length+1} of ${spread.positions.length}.`,`请选择第 ${session.cards.length+1} 张，共 ${spread.positions.length} 张。`)} <span>{spread.positions[session.cards.length].name[locale]}</span></p><TarotDeck session={session} onSelect={(index,pos)=>{setOrigin(pos);dispatch({type:'SELECT',index})}}/></>}
 {session.cards.length>0&&session.status!=='revealing'&&session.status!=='error'&&<ReadingSpread session={session}/>}
 {session.status==='revealing'&&pending&&<CardRevelation card={pending} origin={origin} onDone={revealDone} onError={imageError}/>}
 {session.status==='revealed'&&<div className="ritual-next"><p>{t('Notice one detail before you continue.','继续之前，留意画面中的一个细节。')}</p>{session.cards.length<spread.positions.length?<GothicButton onClick={()=>dispatch({type:'CONTINUE'})}>{t('Choose the next card','选择下一张牌')}</GothicButton>:<GothicButton onClick={()=>{void complete()}}>{t('Read the interpretation','阅读解读')}</GothicButton>}</div>}
 {session.status==='interpreting'&&<p className="loading-state" role="status">{t('Reading the symbols together…','正在把这些象征连接起来……')}</p>}
 {session.status==='error'&&<div className="ritual-error" role="alert"><h2>{t('The reading is safely kept','抽取结果已妥善保留')}</h2><p>{session.error==='image'?t('The original image could not be decoded. Retry it, or continue with the preserved card name and interpretation.','原始牌面无法解码。可以重试图片，或按已固定的牌名与解读继续。'):t('The local interpretation could not be prepared. Your cards will not change when you retry.','本地解读暂时未能生成，重试不会改变已经抽到的牌。')}</p><div className="action-row"><GothicButton onClick={()=>dispatch({type:'RETRY'})}>{t('Retry','重试')}</GothicButton>{session.error==='image'&&<button onClick={revealDone}>{t('Continue without image','暂不显示图片并继续')}</button>}</div></div>}
 {session.status==='cancelled'&&<div className="empty-state"><h2>{t('The ritual is closed','本次仪式已结束')}</h2><p>{t('Your saved readings have not changed.','已保存的历史记录不受影响。')}</p><Link href="/reading" className="gothic-button">{t('Begin again','重新开始')}</Link></div>}
 {!['completed','cancelled'].includes(session.status)&&<button className="cancel-reading" onClick={()=>setCancel(true)}>{t('Close this reading','结束本次占卜')}</button>}{cancel&&<ConfirmModal title={t('Close the reading?','结束本次占卜？')} onClose={()=>setCancel(false)} onConfirm={()=>dispatch({type:'CANCEL'})}>{t('This unsaved session will be closed. Your saved history remains intact.','当前未保存的会话将结束，已保存的历史记录保持不变。')}</ConfirmModal>}</div>
}
