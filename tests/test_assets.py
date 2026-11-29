import copy,importlib.util,json,tempfile,unittest
from pathlib import Path
spec=importlib.util.spec_from_file_location('audit',Path(__file__).resolve().parents[1]/'scripts/audit_assets.py');a=importlib.util.module_from_spec(spec);spec.loader.exec_module(a)
class AssetTests(unittest.TestCase):
 def test_actual_assets(self):self.assertTrue(a.audit()['passed'])
 def test_license_gate(self):self.assertFalse(a.audit(strict_license=True)['passed'])
 def mutated(self,change,expected):
  with tempfile.TemporaryDirectory() as d:
   root=Path(d);m=json.loads((a.ROOT/'asset-manifest.json').read_text());change(m)
   (root/'asset-manifest.json').write_text(json.dumps(m));r=a.audit(root)
   self.assertFalse(r['passed']);self.assertTrue(any(expected in e for e in r['errors']),r['errors'][:3])
 def test_missing_card(self):self.mutated(lambda m:m['cards'].pop(),'Card registry mismatch')
 def test_duplicate_id(self):self.mutated(lambda m:m['cards'].append(copy.deepcopy(m['cards'][0])),'Duplicate IDs')
 def test_wrong_suit(self):self.mutated(lambda m:m['cards'][0].update(suit='cups'),'classification/rank')
 def test_missing_file(self):self.mutated(lambda m:m['cards'][0].update(originalPath='missing.JPG'),'missing or case-mismatched')
 def test_duplicate_bytes(self):self.mutated(lambda m:m['cards'][1].update(checksum=m['cards'][0]['checksum']),'Duplicate original bytes')
 def test_unreviewed(self):self.mutated(lambda m:m['cards'][0].update(verificationStatus='pending'),'missing visual review')
if __name__=='__main__':unittest.main()
