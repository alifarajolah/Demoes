import {readFile,writeFile} from 'node:fs/promises';
const root=new URL('./',import.meta.url);
let index=await readFile(new URL('dist/index.html',root),'utf8');
index=index.replace('<link rel="stylesheet" href="hub.css">','<link rel="stylesheet" href="hub.css"><link rel="stylesheet" href="hub-extension.css">');
index=index.replace(/<title>[^<]*<\/title>/,'<title>هوشمندسازان عصرظهور | پروژه‌ها و دموها</title>');
index=index.replace(/content="پنج دموی[^"]*"/,'content="پروژه‌های شرکت و دموهای تعاملی وب‌سایت‌ها و سامانه‌ها"');
await writeFile(new URL('dist/index.html',root),index);
let hub=await readFile(new URL('dist/hub.js',root),'utf8');
hub=hub.replace("['system','سامانه‌ها']].map(([id,t])", "['system','سامانه‌ها']].filter(([id])=>id==='all'||available.some(s=>s.type===id)).map(([id,t])");
hub=hub.replace('<kbd>Alt ${sites.indexOf(s)+1}</kbd>','<kbd>${sites.indexOf(s)<9?\'Alt \'+(sites.indexOf(s)+1):\'باز کردن\'}</kbd>');
await writeFile(new URL('dist/hub.js',root),hub);
const pkg=JSON.parse(await readFile(new URL('package.json',root),'utf8'));
pkg.name='asr-zohour-platform';pkg.version='2.0.0';pkg.description='Hooshmandsazan Asr Zohour interactive company projects and platform demos';pkg.scripts.release='python export-github.py';
await writeFile(new URL('package.json',root),JSON.stringify(pkg,null,2)+'\n');
let sources=JSON.parse(await readFile(new URL('asset-sources.json',root),'utf8'));
for(const name of ['pardis','way2pay']){try{const records=JSON.parse(await readFile(new URL(`.research/${name}-assets.json`,root),'utf8'));sources=sources.filter(x=>!x.file?.startsWith(name+'-')).concat(records)}catch{}}
await writeFile(new URL('asset-sources.json',root),JSON.stringify(sources,null,2));
console.log('Finalized metadata, navigation filters and source provenance');
