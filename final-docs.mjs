import {readFile,writeFile} from 'node:fs/promises';
import {sites} from './dist/data.js';
const root=new URL('./',import.meta.url);
let systems=await readFile(new URL('dist/systems.js',root),'utf8');
systems=systems.replace('function slotsHtml(service,date){','function slotsHtml(service,date,specialist=\'مشاور اول\'){').replace('slotAvailable(state.bookings,service,date,time)','slotAvailable(state.bookings,service,date,time,specialist)').replace('slotAvailable(state.bookings,d.service,d.date,d.time)','slotAvailable(state.bookings,d.service,d.date,d.time,d.specialist)').replace('<select name="specialist">','<select name="specialist" id="booking-specialist">').replace("t.id==='booking-service'||t.id==='booking-date'","t.id==='booking-service'||t.id==='booking-date'||t.id==='booking-specialist'").replace("slotsHtml($('#booking-service').value,$('#booking-date').value)","slotsHtml($('#booking-service').value,$('#booking-date').value,$('#booking-specialist').value)");
systems=systems.replace("function insight(){","function chartGradient(rows){let at=0;const sum=rows.reduce((n,r)=>n+r.revenue,0)||1,colors=[site.accent,'#9b93ed','#d1cdf8'];return 'conic-gradient('+rows.map((r,i)=>{const start=at;at+=r.revenue/sum*100;return colors[i%colors.length]+' '+start+'% '+at+'%'}).join(',')+')'}\nfunction insight(){");
systems=systems.replace('background:conic-gradient(${site.accent} 0 56%,#9b93ed 56% 84%,#d1cdf8 84% 100%)','background:${chartGradient(rows)}');
await writeFile(new URL('dist/systems.js',root),systems);
let showcase=await readFile(new URL('dist/showcase.js',root),'utf8');showcase=showcase.replace('topic:f.dataset.kind,','kind:f.dataset.kind,topic:f.dataset.kind.startsWith(\'tender\')?\'پیشنهاد مناقصه\':f.dataset.kind.startsWith(\'program\')?\'مشارکت در طرح\':f.dataset.kind.startsWith(\'event\')?\'ثبت‌نام رویداد\':\'تماس\',');await writeFile(new URL('dist/showcase.js',root),showcase);
let extra=await readFile(new URL('dist/hub-extra.js',root),'utf8');extra=extra.replace('راهنمای تصویری مراحل','راهنمای مرحله‌ای');await writeFile(new URL('dist/hub-extra.js',root),extra);
await writeFile(new URL('README.md',root),`# هوشمندسازان عصرظهور

گالری تعاملی پروژه‌های شرکت، وب‌سایت‌ها و ساختارهای پلتفرم

## اجرا

به Node.js نسخه ۲۲ یا جدیدتر نیاز دارد و وابستگی قابل نصب ندارد

\`\`\`powershell
node server.mjs
\`\`\`

نشانی اجرا: http://localhost:4173

آماده‌سازی ورودی‌ها: \`node prepare.mjs\`

بررسی فایل‌ها و منطق: \`node test.mjs\`

## دموها

پلتفرم شامل ${sites.length} دموی مستقل و ${sites.reduce((n,s)=>n+s.features.length,0)} قابلیت اعلام‌شده است

| بخش | دموها |
| --- | --- |
| وب‌سایت‌های مرجع | تأمین مارکت، ویسپار، سانا عایق، بیست بسپار و باما |
| پروژه‌های شرکت | گسترش توسعه‌گری پردیس و راه پرداخت |
| ساختارهای پلتفرم | داشبورد مدیریتی، CRM، اتوماسیون سازمانی، آموزش آنلاین، رزرو خدمات و مدیریت پروژه |

پنج دموی نخست شامل کاتالوگ، فیلتر، جزئیات، مقایسه، سبد و استعلام، ثبت و پیگیری نمونه‌اند

دموی پردیس: طرح‌ها، مناقصه و مزایده، ثبت پیشنهاد، سند نمونه، اخبار و گالری

دموی راه پرداخت: خانه خبری، موضوعات، جست‌وجو، فهرست مطالعه، تنظیم متن، اکوسیستم و رویداد

ساختارهای سامانه‌ای شامل بردهای قابل جابه‌جایی، فرم و گردش تأیید، نمودار و گزارش، درس و آزمون، رزرو و تقویم هستند

## ارائه

- تعویض سریع دمو از منو، نوار بالا و جست‌وجوی Ctrl/⌘ + K
- Alt + 1 تا 9 برای نه دموی نخست
- P برای حالت ارائه و Esc برای خروج
- نمایش موبایل، تبلت و دسکتاپ
- یادداشت و چک‌لیست مستقل هر دمو
- خروجی JSON گزارش جلسه و ذخیره دموهای منتخب
- متن کوتاه، آیکون‌ها، پیش‌نمایش‌ها و انیمیشن با پشتیبانی از کاهش حرکت سیستم
- حذف نقطه پایانی جمله‌ها در رابط با حفظ نشانی‌ها و داده‌های عددی

## انتشار و لینک عمومی

راهنمای کامل در [GITHUB_GUIDE.md](GITHUB_GUIDE.md) و بخش «انتشار و اشتراک‌گذاری» قرار دارد

فایل \`.github/workflows/pages.yml\` با ارسال تغییرات به شاخه \`main\` پوشه \`dist\` را در GitHub Pages منتشر می‌کند

بسته مستقل GitHub با \`python export-github.py\` ساخته می‌شود و در \`dist/assets/asr-zohour-github.zip\` قرار می‌گیرد

این بسته شامل فراداده Sites، پوشه Git یا کلید دسترسی نیست

قالب لینک پس از انتشار موفق در مخزن نمونه

\`\`\`text
https://YOUR-USERNAME.github.io/asr-zohour-platform/
\`\`\`

## اطلاعات نمونه

همه ثبت‌ها در حافظه محلی مرورگر هر بازدیدکننده ذخیره می‌شوند

پرداخت، پیامک، ارسال فرم به شرکت‌ها، انتشار آگهی واقعی، رزرو واقعی و عضویت واقعی انجام نمی‌شود

خبرها، قیمت‌ها، رویدادها، فراخوان‌ها، افراد، درخواست‌ها و گواهی‌های داخل دمو نمونه‌اند

کد ورود نمایشی دموهای اصلی: \`12345\`

کد تخفیف تأمین مارکت: \`DEMO10\`

## بررسی

بررسی داده‌ها، وجود دارایی‌های محلی، ورودی‌های ۱۳ دمو و نحو همه ماژول‌ها با \`test.mjs\` انجام می‌شود

آزمون‌های مستقل منطق، انتقال مراحل گردش کار، تداخل رزرو، تکمیل درس، شاخص‌های برد و ساخت لینک GitHub را پوشش می‌دهند

مسیرهای پنج دموی نخست قبلاً در مرورگر بررسی شده‌اند و در این ویرایش ابزار قبلی کنترل مرورگر در دسترس نبود

## منابع

${sites.filter(s=>s.url).map(s=>'- ['+s.name+']('+s.url+')').join('\n')}

تصاویر عمومی مرجع با نشانی منبع در \`asset-sources.json\` ثبت شده‌اند و خبرهای نمایشی بازنشر خبر روز نیستند

تصویر مزرعه، پیش‌نمایش ساختارها و تصویرهای فنی به‌صورت SVG مستقل ساخته شده‌اند

فونت Vazirmatn به‌صورت محلی همراه پروژه است
`);
console.log('Finalized reservation availability, report chart and handoff documentation');
