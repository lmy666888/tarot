import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Tarot — Atmosphere Atelier',description:'Local visual design laboratory. Three directions, one atmosphere engine. No public release.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
