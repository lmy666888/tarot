'use client';
import {useOptionalProduct} from '../components/product/ProductProvider';
import {GothicHeading,GothicButton} from '../components/product/UI';
export default function ErrorPage({reset}:{reset:()=>void}){const product=useOptionalProduct();const t=product?.t??((en:string,zh:string)=>`${en} / ${zh}`);return <div className="empty-state"><GothicHeading>{t('A pause in the manuscript','手抄本暂时停笔')}</GothicHeading><p>{t('The page could not open. Your saved readings stay on this device. Try opening it again.','页面暂时无法打开，已保存的占卜仍留在此设备。可以再次尝试。')}</p><GothicButton onClick={reset}>{t('Try again','再试一次')}</GothicButton></div>}
