"""Read-only integrity audit. --strict-license also enforces release licensing gate."""
from pathlib import Path
from PIL import Image
import argparse, hashlib, json, sys
ROOT=Path(__file__).resolve().parents[1]
EXPECTED={f'major-{i:02}' for i in range(22)}|{f'{s}-{i:02}' for s in ('swords','wands','cups','pentacles') for i in range(1,15)}
def audit(root=ROOT, strict_license=False):
 m=json.loads((root/'asset-manifest.json').read_text()); errors=[]; warnings=[]; entries=m['cards']+m['decorative']; ids=[e['id'] for e in entries]
 if len(ids)!=len(set(ids)):errors.append('Duplicate IDs')
 actual={e['id'] for e in m['cards']}
 if actual!=EXPECTED:errors.append(f'Card registry mismatch: missing={sorted(EXPECTED-actual)}, extra={sorted(actual-EXPECTED)}')
 if len(m['cards'])!=78:errors.append('Expected exactly 78 card entries')
 if {e['id'] for e in m['decorative']}!={'background','card-back','reading-decoration'} or len(m['decorative'])!=3:errors.append('Decorative registry mismatch')
 seen={}
 for e in entries:
  id=e['id']
  if e['suit']!='decorative' and id!=f"{e['suit']}-{e['rank']:02}":errors.append(f'{id}: classification/rank mismatch')
  if e['checksum'] in seen:errors.append(f"Duplicate original bytes: {id}/{seen[e['checksum']]}")
  seen[e['checksum']]=id
  if e['verificationStatus']!='visually-verified':errors.append(f'{id}: missing visual review')
  if e['licenseStatus']!='verified':
   (errors if strict_license else warnings).append(f'{id}: license unverified')
  for key,check in [('originalPath','checksum'),('optimizedPath','optimizedChecksum')]:
   relative=Path('public')/e[key].lstrip('/') if key=='optimizedPath' else Path(e[key])
   path=root/relative
   if not path.resolve().is_relative_to(root.resolve()):errors.append(f'{id}: path escapes repository');continue
   current=root
   for part in relative.parts:
    if not current.is_dir() or part not in {x.name for x in current.iterdir()}:errors.append(f'{id}: missing or case-mismatched path {relative}');break
    current=current/part
   else:
    try:
     if hashlib.sha256(path.read_bytes()).hexdigest()!=e[check]:errors.append(f'{id}: checksum changed {key}')
     with Image.open(path) as im:
      im.load()
      if im.size!=(e['width'],e['height']):errors.append(f'{id}: dimensions changed {key}')
     with Image.open(path) as im:im.verify()
    except Exception as exc:errors.append(f'{id}: decode failed {key}: {exc}')
  try:
   with Image.open(root/e['originalPath']) as a, Image.open(root/'public'/e['optimizedPath'].lstrip('/')) as b:
    if a.convert('RGBA').tobytes()!=b.convert('RGBA').tobytes():errors.append(f'{id}: processed pixels differ')
  except Exception:pass # Missing/undecodable paths already recorded above.
 return {'passed':not errors,'cardCount':len(m['cards']),'decorativeCount':len(m['decorative']),'errors':errors,'warnings':warnings}
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--strict-license',action='store_true');args=parser.parse_args()
 report=audit(strict_license=args.strict_license); print(json.dumps(report,ensure_ascii=False,indent=2));sys.exit(0 if report['passed'] else 1)
