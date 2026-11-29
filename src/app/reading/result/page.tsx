import ReadingResult from '../../../components/product/ReadingResult';
export default async function Page({searchParams}:{searchParams:Promise<{id?:string}>}){const {id}=await searchParams;return <ReadingResult id={id}/>}
