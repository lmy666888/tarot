import unittest,json,hashlib
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
class VariantTests(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  cls.quality=json.loads((ROOT/'data/asset-quality.json').read_text())['assets'];cls.m=json.loads((ROOT/'asset-manifest.json').read_text());cls.original={e['id']:e for e in cls.m['cards']+cls.m['decorative']}
 def test_all_assets_and_sizes(self):
  self.assertEqual({e['id'] for e in self.quality},set(self.original));self.assertEqual(len(self.quality),81)
  for e in self.quality:
   for name,cap in [('thumbnail',160),('standard',600),('detail',1200)]:
    v=e['variants'][name];self.assertLessEqual(v['width'],min(cap,e['nativeWidth']));self.assertLessEqual(v['height'],e['nativeHeight']);self.assertFalse(v['upscaled']);self.assertAlmostEqual(v['width']/v['height'],e['nativeWidth']/e['nativeHeight'],delta=.006)
    path=ROOT/'public'/v['path'].lstrip('/');self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(),v['checksum'])
    with Image.open(path) as im:im.load();self.assertEqual(im.size,(v['width'],v['height']))
 def test_low_native_count(self):
  self.assertEqual(sum(e['qualityTier']=='native-low' for e in self.quality if e['id'] in {x['id'] for x in self.m['cards']}),58)
 def test_original_source_unchanged(self):
  for e in self.original.values():self.assertEqual(hashlib.sha256((Path(self.m['sourceRoot'])/e['sourceRelativePath']).read_bytes()).hexdigest(),e['checksum'])
 def test_license_separation_and_no_distribution(self):
  register=json.loads((ROOT/'data/license-register.json').read_text());self.assertEqual({e['assetId'] for e in register['assets']},set(self.original))
  for e in register['assets']:
   self.assertFalse(e['publicDistributionAllowed']);self.assertEqual(e['allowedUse'],'local-development-and-design-verification-only');self.assertIn('specificScanStatus',e);self.assertIn('recoloringStatus',e);self.assertIn('originalArtworkStatus',e);self.assertIn('decorationStatus',e);self.assertIn('fontStatus',e)
if __name__=='__main__':unittest.main()
