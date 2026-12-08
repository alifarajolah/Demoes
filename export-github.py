from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
base=Path(__file__).parent
destination=base/'dist'/'assets'/'asr-zohour-github.zip'
allow=['package.json','server.mjs','prepare.mjs','preview-assets.mjs','test.mjs','domain-tests.mjs','README.md','GITHUB_GUIDE.md','asset-sources.json','.gitignore','export-github.py','.github/workflows/pages.yml']
files=[base/name for name in allow]
files += [p for p in (base/'dist').rglob('*') if p.is_file() and p.suffix not in ['.zip','.tar','.gz']]
with ZipFile(destination,'w',ZIP_DEFLATED) as archive:
 for p in files:
  if p.is_file():archive.write(p,p.relative_to(base).as_posix())
print(f'GitHub package: {destination.name}, {len(files)} files, {destination.stat().st_size} bytes')
