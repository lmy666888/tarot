'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState,useCallback,type ReactNode} from 'react';
import {AtmosphereEngine,EMPTY_DIAGNOSTICS,type Diagnostics} from '../atmosphere/AtmosphereEngine';
import {PRODUCTION_ATMOSPHERE,BRAND} from '../../config/production-atmosphere';
import {useProduct} from './ProductProvider';
export function ProductShell({children}:{children:ReactNode}){
 const path=usePathname();const {data,t,locale,setLocale,reduced,notice,storageIssue}=useProduct();const [open,setOpen]=useState(false),[diagnostics,setDiagnostics]=useState<Diagnostics>(EMPTY_DIAGNOSTICS);const onDiagnostics=useCallback((d:Diagnostics)=>setDiagnostics(d),[]);
 if(path==='/design-lab')return children;
 const nav=[['/',t('Home','首页')],['/reading',t('Reading','占卜')],['/encyclopedia',t('Arcana','塔罗图鉴')],['/history',t('History','历史记录')],['/favorites',t('Favorites','收藏')]];
 return <div className={`product-shell ${locale==='zh'?'locale-zh':''} ${reduced?'motion-reduced':''}`}>
 <div className="product-world"><AtmosphereEngine config={PRODUCTION_ATMOSPHERE} paused={data.preferences.pauseBackground||!data.preferences.animations} reducedMotion={reduced} onDiagnostics={onDiagnostics}/><div className="world-reading-shade"/></div>
 <header className="product-header"><Link href="/" className="brand-lockup" aria-label={t('The Arcana home','The Arcana 首页')} onClick={()=>setOpen(false)}><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="13"/><path d="M20 1L24 16L39 20L24 24L20 39L16 24L1 20L16 16Z"/></svg><span>{BRAND.name}</span></Link><button className="menu-button" aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(!open)}>{t(open?'Close menu':'Menu',open?'关闭菜单':'菜单')}</button><nav id="main-navigation" aria-label={t('Main navigation','主导航')} className={open?'open':''}>{nav.map(([href,label])=><Link href={href} key={href} aria-current={path===href||(href!=='/'&&path.startsWith(href))?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}</nav><div className="header-utilities"><button className="language-switch" aria-label={t('Switch to Simplified Chinese','Switch to English')} onClick={()=>setLocale(locale==='en'?'zh':'en')}>{locale==='en'?'中文':'EN'}</button><Link href="/settings" aria-label={t('Settings','设置')} className="settings-link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L15 7L21 8L18 13L19 20L12 18L5 20L6 13L3 8L9 7Z"/><circle cx="12" cy="11" r="3"/></svg></Link></div></header>
 <main className="product-main" key={path}>{children}</main>
 <footer className="product-footer"><span className="footer-sigil" aria-hidden="true">✧</span><p>{t('Tarot is a tool for symbolic reflection, not a guarantee of future events.','塔罗是一种象征性反思工具，并不保证未来事件的发生。')}</p><p>{t('Your questions and readings stay on this device.','你的问题与占卜记录仅保存在此设备。')}</p></footer>
 {(notice||storageIssue)&&<div className={`product-notice ${storageIssue?'storage-issue':''}`} role="status">{storageIssue??notice}</div>}
 <script type="application/json" id="product-atmosphere-config" dangerouslySetInnerHTML={{__html:JSON.stringify(PRODUCTION_ATMOSPHERE)}}/><script type="application/json" id="product-diagnostics" dangerouslySetInnerHTML={{__html:JSON.stringify(diagnostics)}}/>
 </div>
}
