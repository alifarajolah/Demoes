from pathlib import Path
from urllib.parse import urljoin
from concurrent.futures import ThreadPoolExecutor
from bs4 import BeautifulSoup
from PIL import Image
from io import BytesIO
import requests,json,re
base=Path(__file__).parent
def fetch(item):
 name,url=item
 try:
  r=requests.get(url,timeout=22,headers={'User-Agent':'Mozilla/5.0'});r.raise_for_status();r.encoding=r.apparent_encoding
  (base/'.research'/(name+'.html')).write_text(r.text,encoding='utf8')
  soup=BeautifulSoup(r.text,'html.parser')
  urls=[]
  for tag in soup.select('img'):
   src=tag.get('data-src') or tag.get('src','')
   if not src or src.startswith('data:'):continue
   src=urljoin(url,src)
   if src not in urls and not re.search(r'logo|icon|avatar|gif|svg',src,re.I):urls.append(src)
  for src in re.findall(r'url\([\"\']?([^\)\"\']+)',r.text):
   src=urljoin(url,src)
   if re.search(r'\.(?:jpg|jpeg|webp|png)',src,re.I) and src not in urls:urls.append(src)
  for tag in soup(['script','style']):tag.decompose()
  summary=soup.get_text(' ',strip=True)
  saved=[]
  for src in urls[:12]:
   try:
    response=requests.get(src,timeout=18,headers={'User-Agent':'Mozilla/5.0','Referer':url});response.raise_for_status()
    im=Image.open(BytesIO(response.content))
    if im.width<250 or im.height<120:continue
    im.thumbnail((1400,950));filename=f'{name}-{len(saved)}.webp';im.save(base/'dist'/'assets'/filename,'WEBP',quality=84)
    saved.append({'file':filename,'source':src})
    if len(saved)>=5:break
   except Exception:continue
  (base/'.research'/(name+'-assets.json')).write_text(json.dumps(saved,ensure_ascii=False,indent=2),encoding='utf8')
  return {'site':name,'title':soup.title.get_text() if soup.title else '', 'text':summary[:1800],'assets':saved}
 except Exception as e:return {'site':name,'error':str(e)[:180]}
for result in ThreadPoolExecutor(max_workers=2).map(fetch,[('pardis','https://www.gtpardis.ir/'),('way2pay','https://way2pay.ir/')]):print(json.dumps(result,ensure_ascii=False))
