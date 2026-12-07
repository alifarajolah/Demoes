from pathlib import Path
from urllib.parse import urljoin,parse_qs,urlsplit
from bs4 import BeautifulSoup
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageOps,ImageDraw
from io import BytesIO
import requests,json,re

base=Path(__file__).parent
out=base/'dist'/'assets'
jobs=[]
origins={'tamin':'https://tamin-market.com','vispar':'https://vispar.co','sana':'https://sanaig.ir','bist':'https://bistbasparco.com','bama':'https://bama.ir'}
for site in origins:
    soup=BeautifulSoup((base/'.research'/(site+'.html')).read_text(encoding='utf8'),'html.parser')
    urls=[]
    for image in soup.select('img'):
        url=image.get('data-src') or image.get('src','')
        if not url or url.startswith('data:'):continue
        if site=='tamin' and '/_next/image?' in url: url=parse_qs(urlsplit(url).query)['url'][0]
        url=urljoin(origins[site],url)
        if url not in urls and '.svg' not in url and 'logo.aspx' not in url:urls.append(url)
    selected={'tamin':list(range(0,23)), 'vispar':[0,2,3,6,9,14,15,16,17,18], 'sana':[0,1,2,3,7,8,9,10,11,16], 'bist':[0,4,6,7,8,9,12,13,14,20], 'bama':[0,3,5,7,9,11,13,15]}[site]
    for i,index in enumerate(selected):
        if index<len(urls):jobs.append((f'{site}-{i}.webp',urls[index]))
jobs += [('landscape.webp','https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=85&fit=crop'),('car-bmw.webp','https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000&q=85&fit=crop'),('car-benz.webp','https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1000&q=85&fit=crop'),('factory.webp','https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1400&q=85&fit=crop')]
def download(job):
    name,url=job
    try:
        r=requests.get(url,timeout=35);r.raise_for_status()
        im=Image.open(BytesIO(r.content));im.thumbnail((1600,1200))
        im.save(out/name,'WEBP',quality=86)
        return {'file':name,'source':url,'size':im.size}
    except Exception as e:return {'file':name,'error':str(e)[:160]}
results=list(ThreadPoolExecutor(max_workers=10).map(download,jobs))
(base/'asset-sources.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf8')
for r in results:print(json.dumps(r,ensure_ascii=False))
try:
    css=requests.get('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&display=swap',timeout=30,headers={'User-Agent':'Mozilla/5.0'}).text
    fonts=re.findall(r'url\((https:[^)]+)\)',css)
    fontcss=[]
    for i,url in enumerate(dict.fromkeys(fonts)):
        data=requests.get(url,timeout=30);data.raise_for_status();(out/f'vazirmatn-{i}.woff2').write_bytes(data.content)
        css=css.replace(url,f'vazirmatn-{i}.woff2')
    (out/'fonts.css').write_text(css,encoding='utf8')
    print('font subsets:',len(fonts))
except Exception as e:print('font error',str(e))
thumbs=[]
for p in out.glob('*.webp'):
    im=Image.open(p).convert('RGB');im=ImageOps.contain(im,(220,135))
    tile=Image.new('RGB',(240,165),'#dedfe2');tile.paste(im,((240-im.width)//2,0));ImageDraw.Draw(tile).text((8,143),p.name,fill='#111111');thumbs.append(tile)
sheet=Image.new('RGB',(240*6,165*((len(thumbs)+5)//6)),'white')
for i,im in enumerate(thumbs):sheet.paste(im,((i%6)*240,(i//6)*165))
sheet.save(base/'.research'/'contact.jpg')
