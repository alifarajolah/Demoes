from pathlib import Path
base=Path(__file__).parent/'dist'
p=base/'demo.js';text=p.read_text(encoding='utf8')
text=text.replace('const money=n=>fa(Math.round(n));','const money=n=>fa(Math.round(n));\nconst yearLabel=n=>fa(n).replaceAll("٬","");')
text=text.replace('fa(p.year)','yearLabel(p.year)').replace('fa(d.year)','yearLabel(d.year)')
old="site.id==='sana'?en:categories[Math.min(i,categories.length-1)]"
new="site.id==='sana'?en:site.id==='vispar'?['آبیاری قطره‌ای','لوله و اتصالات UPVC','شیرآلات صنعتی'][i]:['لوله و اتصالات تک لایه','لوله و اتصالات پنج لایه','مخازن پلی اتیلن'][i]"
assert old in text;text=text.replace(old,new)
old="i===5?'نیوپایپ':i===6?'نیوفلکس':i===4?'آذین لوله':'ایزی پایپ'"
new="{2:'ماهان پلاست',3:'کیز ایران',4:'آذین لوله',5:'نیوپایپ',6:'نیوفلکس',7:'پارس زنده رود پلاست'}[i]"
assert old in text;text=text.replace(old,new)
p.write_text(text,encoding='utf8')
p=base/'data.js';text=p.read_text(encoding='utf8')
old="['سه‌راهی فاضلابی','فاضلاب و پوشفیت','نیوفلکس',297000,'tamin-22.webp','پلی پروپیلن']"
new=old+",['شیر کشویی کیز ایران','شیرآلات','کیز ایران',1295000,'bist-6.webp','آلیاژ برنج'],['لوله و اتصالات ماهان پلاست','لوله سفید','ماهان پلاست',89000,'tamin-21.webp','پلی پروپیلن'],['سه‌راهی پارس زنده رود','لوله سفید','پارس زنده رود پلاست',125000,'tamin-22.webp','پلی پروپیلن']"
assert old in text;text=text.replace(old,new);p.write_text(text,encoding='utf8')
print('Finalized brand routes, year formatting and sample brand coverage.')
