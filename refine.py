from pathlib import Path
base=Path(__file__).parent/'dist'
replacements={
 'demo.js':[
  ("import {icon,esc,fa} from './icons.js';","import {icon,esc,fa,normalizeText} from './icons.js';"),
  ('<option value="">انتخاب شهر</option>تهران</option>','<option value="">انتخاب شهر</option><option>تهران</option>'),
  ("[p.name,p.brand,p.category,p.code].join(' ').toLowerCase().includes(filters.q.toLowerCase())","normalizeText([p.name,p.brand,p.category,p.code].join(' ')).includes(normalizeText(filters.q))"),
  ('data-action="${action}" ${attrs}>','data-action="${action}" aria-label="${esc(label)}" ${attrs}>'),
 ],
 'hub.js':[
  ("import {icon,esc,fa} from './icons.js';","import {icon,esc,fa,normalizeText} from './icons.js';"),
  ('data-action="${action}">${icon(ico)}','data-action="${action}" aria-label="${esc(label)}">${icon(ico)}'),
  ('class="mini-page mini-${s.id}" style=','class="mini-page mini-${s.id}" aria-hidden="true" style='),
  ("[s.name,s.en,s.description,s.domain,...s.tags].join(' ').toLowerCase().includes(query.toLowerCase())","normalizeText([s.name,s.en,s.description,s.domain,...s.tags].join(' ')).includes(normalizeText(query))"),
  ("[s.name,s.en,s.domain,...s.tags].join(' ').toLowerCase().includes(q.toLowerCase())","normalizeText([s.name,s.en,s.domain,...s.tags].join(' ')).includes(normalizeText(q))"),
  ("frames.clear();sessionStorage.clear();","frames.clear();for(const key of Object.keys(sessionStorage))if(key.startsWith('ds-route-'))sessionStorage.removeItem(key);"),
  ('<p>با دمو استودیو، مشتری می‌تواند مسیرهای اصلی هر سایت را به‌صورت تعاملی تجربه کند.</p>','<p>دمو استودیو، پلتفرمی یکپارچه برای ارائه دموهای تعاملی وب‌سایت‌هاست؛ با جابه‌جایی سریع بین پروژه‌ها و نمایش قابلیت‌ها، به مشتری کمک می‌کند پیش از تصمیم‌گیری، تجربه واقعی استفاده از هر سایت را ببیند.</p>'),
 ]
}
for filename,pairs in replacements.items():
 p=base/filename
 text=p.read_text(encoding='utf8')
 for old,new in pairs:
  assert old in text,(filename,old)
  text=text.replace(old,new)
 p.write_text(text,encoding='utf8')
print('Applied form, accessibility, Persian search and storage refinements.')
