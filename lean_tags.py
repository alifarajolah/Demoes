from pathlib import Path
p=Path(__file__).parent/'dist'/'data.js';s=p.read_text(encoding='utf8')
replacements={
 "['فروشگاه و سبد خرید','جست‌وجوی هوشمند','مقایسه محصول']":"['سبد خرید','فیلتر','مقایسه']",
 "['کاتالوگ محصولات','استعلام قیمت','باشگاه مجریان']":"['کاتالوگ','استعلام','مجریان']",
 "['انتخاب عایق','پروژه‌ها','مشاوره تخصصی']":"['عایق','پروژه','مشاوره']",
 "['محصولات و برندها','پیش‌فاکتور','سامانه مشتریان']":"['محصولات','پیش‌فاکتور','حساب مشتری']",
 "['جست‌وجوی خودرو','ثبت آگهی','تخمین و مقایسه']":"['جست‌وجو','ثبت آگهی','تخمین قیمت']"
}
for old,new in replacements.items():
 assert old in s,old
 s=s.replace(old,new)
p.write_text(s,encoding='utf8')
p=Path(__file__).parent/'dist'/'hub.js';s=p.read_text(encoding='utf8')
old='s.tags.map(t=>`<span>${t}</span>`)'
new='s.tags.map((t,i)=>`<span>${icon((s.id===\'bama\'?[\'search\',\'plus\',\'chart\']:s.id===\'tamin\'?[\'cart\',\'filter\',\'compare\']:[\'file\',\'message\',\'layers\'])[i])}${t}</span>`)'
assert old in s;s=s.replace(old,new);p.write_text(s,encoding='utf8')
print('Converted text tags into compact icon labels.')
