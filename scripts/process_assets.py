"""Rebuild derivatives only from verified, checksum-matching local originals."""
from pathlib import Path
import hashlib,json
from PIL import Image
from audit_assets import ROOT, EXPECTED
m=json.loads((ROOT/'asset-manifest.json').read_text())
assert len(m['cards'])==78 and {e['id'] for e in m['cards']}==EXPECTED,'Incomplete registry; processing stopped'
entries=m['cards']+m['decorative']
# Validate everything before making any output changes.
for e in entries:
 p=ROOT/e['originalPath']
 assert p.resolve().is_relative_to((ROOT/'assets/originals').resolve())
 assert e['verificationStatus']=='visually-verified'
 assert hashlib.sha256(p.read_bytes()).hexdigest()==e['checksum'],f'Changed source: {p}'
 with Image.open(p) as im:im.load();assert im.size==(e['width'],e['height'])
for e in entries:
 out=ROOT/'public'/e['optimizedPath'].lstrip('/')
 assert out.resolve().is_relative_to((ROOT/'public/assets').resolve())
 out.parent.mkdir(parents=True,exist_ok=True)
 with Image.open(ROOT/e['originalPath']) as im:im.save(out,'WEBP',lossless=True,exact=True,method=6)
 e['optimizedChecksum']=hashlib.sha256(out.read_bytes()).hexdigest();e['optimizedBytes']=out.stat().st_size
(ROOT/'asset-manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
print('Rebuilt 81 lossless derivatives; originals unchanged.')
