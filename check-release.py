from pathlib import Path
from zipfile import ZipFile
base=Path(__file__).parent
archive=base/'dist'/'assets'/'asr-zohour-github.zip'
dest=(base/'.qa'/'release-check').resolve()
with ZipFile(archive) as z:
 assert z.testzip() is None
 names=z.namelist()
 assert '.github/workflows/pages.yml' in names
 assert 'domain-tests.mjs' in names
 assert 'dist/demos/pardis/index.html' in names
 assert 'dist/demos/way2pay/index.html' in names
 assert not any(n.startswith(('.git/','.openai/','.qa/')) for n in names)
 assert not any(n.endswith('.zip') for n in names)
 for name in names:
  target=(dest/name).resolve()
  assert target.is_relative_to(dest)
 z.extractall(dest)
print('Release archive verified and extracted into isolated QA directory')
