from pathlib import Path
from bs4 import BeautifulSoup
import json,re
for name in ['tamin','sana','bist','vispar']:
    raw=(Path('.research')/(name+'.html')).read_text(encoding='utf8')
    s=BeautifulSoup(raw,'html.parser')
    for tag in s(['script','style']): tag.decompose()
    imgs=[i.get('data-src') or i.get('src') for i in s.select('img') if not (i.get('src','').startswith('data:') and not i.get('data-src'))]
    print(json.dumps({'site':name,'text':s.get_text(' ',strip=True)[:3300],'images':imgs[:25],'backgrounds':re.findall(r'url\(([^)]+)\)',raw)[:8]},ensure_ascii=False))
