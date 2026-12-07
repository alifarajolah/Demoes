import {mkdir,writeFile} from 'node:fs/promises';
import {sites} from './dist/data.js';
for(const site of sites){
 const dir=new URL(`./dist/demos/${site.id}/`,import.meta.url);
 await mkdir(dir,{recursive:true});
 await writeFile(new URL('index.html',dir),`<!doctype html>
<html lang="fa" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="${site.accent}"><meta name="description" content="دموی تعاملی مستقل ${site.name} با داده‌های نمونه برای ارائه به مشتری"><meta name="robots" content="noindex,nofollow"><title>${site.name} | دموی تعاملی</title><link rel="icon" href="../../assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="../../assets/fonts.css"><link rel="stylesheet" href="../../demo.css"><link rel="stylesheet" href="../../demo-readability.css"><link rel="stylesheet" href="../../motion.css"></head><body data-site="${site.id}"><div id="site-app"><div class="loading">در حال آماده‌سازی دمو...</div></div><div id="compare-dock-root"></div><div id="modal-root"></div><div class="demo-toast" id="demo-toast" role="status" aria-live="polite"></div><div class="print-document" id="print-document"></div><script type="module" src="../../demo.js"></script></body></html>\n`,'utf8');
}
console.log('Prepared 5 independent demo entry points.');
