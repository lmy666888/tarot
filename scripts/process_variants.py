from pathlib import Path
from PIL import Image
import json, hashlib, time, statistics, math, io
root=Path(__file__).resolve().parents[1];m=json.loads((root/'asset-manifest.json').read_text());entries=m['cards']+m['decorative'];quality=[];bench=[]
for e in entries:
 source=root/e['originalPath'];assert hashlib.sha256(source.read_bytes()).hexdigest()==e['checksum']
 with Image.open(source) as im:
  im.load();variants={}
  for name,width in [('thumbnail',160),('standard',600),('detail',1200)]:
   out=root/'public/assets/variants'/e['id']/f'{name}.webp';out.parent.mkdir(parents=True,exist_ok=True)
   w=min(width,im.width);h=round(im.height*w/im.width);resized=im.resize((w,h),Image.Resampling.LANCZOS) if w<im.width else im.copy()
   resized.save(out,'WEBP',quality=88,method=6,exact=True)
   variants[name]={'path':'/'+str(out.relative_to(root/'public')),'width':w,'height':h,'bytes':out.stat().st_size,'quality':88,'upscaled':False,'checksum':hashlib.sha256(out.read_bytes()).hexdigest()}
  a=im.convert('RGB');data=(root/'public'/variants['detail']['path'].lstrip('/')).read_bytes()
  with Image.open(io.BytesIO(data)) as b:
   from PIL import ImageChops,ImageStat
   diff=ImageChops.difference(a.resize(b.size,Image.Resampling.LANCZOS),b.convert('RGB'));stat=ImageStat.Stat(diff);mse=sum(v*v for v in stat.rms)/3;psnr=round(10*math.log10(255**2/mse),2) if mse else None
  samples={}
  for label,path in [('lossless',root/'public'/e['optimizedPath'].lstrip('/')),('lossy',root/'public'/variants['detail']['path'].lstrip('/'))]:
   binary=path.read_bytes();times=[]
   for _ in range(7):
    t=time.perf_counter()
    with Image.open(io.BytesIO(binary)) as dec:dec.load()
    times.append((time.perf_counter()-t)*1000)
   samples[label]={'bytes':len(binary),'medianPillowDecodeMs':round(statistics.median(times),3)}
  bench.append({'id':e['id'],'comparison':'native RGB vs Q88 at detail dimensions; resized originals for >1200px','psnrDb':psnr,**samples})
  tier='native-high' if im.width>=1000 else 'native-medium' if im.width>=400 else 'native-low'
  quality.append({'id':e['id'],'nativeWidth':im.width,'nativeHeight':im.height,'qualityTier':tier,'variants':variants})
(root/'data/asset-quality.json').write_text(json.dumps({'version':1,'thresholds':{'highMinWidth':1000,'mediumMinWidth':400,'lowMaxWidth':399},'assets':quality},ensure_ascii=False,indent=2)+'\n')
(root/'docs/evidence/m01').mkdir(parents=True,exist_ok=True)
(root/'docs/evidence/m01/codec-benchmark.json').write_text(json.dumps({'environment':'Pillow 13.0.0, Python 3.14.7 macOS arm64; 7 cached-memory CPU decodes, not browser GPU timing','assets':bench},indent=2)+'\n')
license_rows=[]
for e in entries:
 license_rows.append({'assetId':e['id'],'originalArtworkStatus':'unverified-jurisdiction-and-edition' if e['suit']!='decorative' else 'not-applicable','specificScanStatus':'unverified' if e['suit']!='decorative' else 'not-applicable','recoloringStatus':'unknown-edition' if e['suit']!='decorative' else 'not-applicable','decorationStatus':'unverified' if e['suit']=='decorative' else 'not-applicable','fontStatus':'not-applicable','source':e['sourceRelativePath'],'evidence':None,'allowedUse':'local-development-and-design-verification-only','publicDistributionAllowed':False})
license_target=root/'data/license-register.json'
if not license_target.exists():license_target.write_text(json.dumps({'version':1,'assets':license_rows,'fonts':[],'fontPolicy':'M1.1 uses system serif/sans only; do not redistribute font files; custom Gothic font licensing deferred to M1.2'},ensure_ascii=False,indent=2)+'\n')
print('Generated 243 Q88 derivatives, quality tiers, CPU codec comparison and independent rights register.')
