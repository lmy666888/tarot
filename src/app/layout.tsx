import type {Metadata} from 'next';
import {ProductProvider} from '../components/product/ProductProvider';
import {ProductShell} from '../components/product/ProductShell';
import './globals.css';
import './product.css';
import './static-silver.css';
export const metadata:Metadata={title:'The Arcana — Beyond the Veil of Fate',description:'An immersive tarot sanctuary for symbolic reflection. Private, local and grounded in the Rider–Waite–Smith imagery.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><head><link rel="preload" href="/fonts/unifrakturmaguntia-60bb223e3768.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/cormorantgaramond-3ed39130134b.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="stylesheet" href="/fonts/fonts.css"/></head><body><ProductProvider><ProductShell>{children}</ProductShell></ProductProvider></body></html>}
