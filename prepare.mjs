import {mkdir,writeFile} from 'node:fs/promises';
import {sites} from './dist/data.js';
for(const site of sites){
 const dir=new URL(`./dist/demos/${site.id}/`,import.meta.url),special=Boolean(site.engine),script=site.engine==='system'?'systems.js':site.engine==='showcase'?'showcase.js':'demo.js';
 await mkdir(dir,{recursive:true});
 const styles=special?'<link rel="stylesheet" href="../../extended.css">':'<link rel="stylesheet" href="../../demo.css"><link rel="stylesheet" href="../../demo-readability.css">';
 const mount=special?'<div id="demo-app"></div>':'<div id="site-app"><div class="loading">در حال آماده‌سازی دمو</div></div><div id="compare-dock-root"></div>';
 await writeFile(new URL('index.html',dir),`<!doctype html>
<html lang="fa" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="${site.accent}"><meta name="description" content="دموی تعاملی ${site.name} در هوشمندسازان عصرظهور"><meta name="robots" content="noindex,nofollow"><title>${site.name} | هوشمندسازان عصرظهور</title><link rel="icon" href="../../assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="../../assets/fonts.css">${styles}<link rel="stylesheet" href="../../motion.css"></head><body data-site="${site.id}">${mount}<div id="modal-root"></div><div class="demo-toast" id="demo-toast" role="status" aria-live="polite"></div><div class="print-document" id="print-document"></div><script type="module" src="../../${script}"></script></body></html>\n`,'utf8');
}
await writeFile(new URL('./dist/.nojekyll',import.meta.url),'');
console.log(`Prepared ${sites.length} independent demo entry points`);
