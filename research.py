from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import requests, re, json

base = Path(__file__).parent
(base / '.research').mkdir(exist_ok=True)
sites = {'tamin':'https://tamin-market.com/fa','vispar':'https://vispar.co/','sana':'https://sanaig.ir/','bist':'https://bistbasparco.com/','bama':'https://bama.ir/'}
def get_site(item):
    name,url = item
    try:
        r=requests.get(url,timeout=35,headers={'User-Agent':'Mozilla/5.0'})
        r.encoding=r.apparent_encoding
        (base / '.research' / (name+'.html')).write_text(r.text,encoding='utf-8')
        images=re.findall(r'(?:src|data-src|poster)=[\"\']([^\"\']+)',r.text)
        css=re.findall(r'href=[\"\']([^\"\']+\.css[^\"\']*)',r.text)
        return {'site':name,'status':r.status_code,'images':images[:70],'css':css[:12],'title':re.findall(r'<title>(.*?)</title>',r.text,re.S)}
    except Exception as e:
        return {'site':name,'error':str(e)}
for result in ThreadPoolExecutor(max_workers=5).map(get_site,sites.items()):
    print(json.dumps(result,ensure_ascii=False))
