'use client';
import Link from 'next/link';
import {useOptionalProduct} from '../components/product/ProductProvider';
import {GothicHeading} from '../components/product/UI';
export default function NotFound(){const product=useOptionalProduct();const t=product?.t??((en:string,zh:string)=>`${en} / ${zh}`);return <div className="empty-state"><GothicHeading>{t('An uncharted page','尚未收录的一页')}</GothicHeading><p>{t('This page or card is not in the archive.','这张牌或页面不在档案之中。')}</p><Link className="gothic-button" href="/">{t('Return home','返回首页')}</Link></div>}
