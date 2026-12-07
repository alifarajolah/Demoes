import {strict as assert} from 'node:assert';
import {access,readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {sites} from './dist/data.js';
import {normalizeText} from './dist/icons.js';
const ids=new Set();assert.equal(sites.length,5);
for(const site of sites){
 assert(!ids.has(site.id));ids.add(site.id);
 assert(site.features.length>=14);assert(site.products.length>=8);
 await access(new URL(`./dist/demos/${site.id}/index.html`,import.meta.url));
 await access(new URL(`./dist/assets/${site.hero}`,import.meta.url));
 const products=new Set();
 for(const p of site.products){assert(!products.has(p.id));products.add(p.id);assert(p.price>0);await access(new URL(`./dist/assets/${p.image}`,import.meta.url));if(site.id==='bama'){assert(p.year>1300);assert(p.km>=0);assert(p.city);}}
}
for(const file of ['demo.js','hub.js','data.js','icons.js']){const result=spawnSync(process.execPath,['--check',`dist/${file}`],{encoding:'utf8'});assert.equal(result.status,0,result.stderr);}
const hub=await readFile(new URL('./dist/hub.js',import.meta.url),'utf8'),demo=await readFile(new URL('./dist/demo.js',import.meta.url),'utf8');
assert.equal(normalizeText('تأمین ۲۰۷'),normalizeText('تامین 207'));
assert.equal(normalizeText('كالا ١٢'),normalizeText('کالا ۱۲'));
assert(!demo.includes('fetch('),'Demo registrations must stay local.');
const manifest=JSON.parse(await readFile(new URL('./.openai/hosting.json',import.meta.url),'utf8'));assert.equal(manifest.static.directory,'dist');assert.equal(manifest.project_id,'appgprj_6b17164385948191b4d743de88eced0b');
console.log(`Passed: 5 isolated demos, ${sites.reduce((n,s)=>n+s.products.length,0)} sample records, ${sites.reduce((n,s)=>n+s.features.length,0)} declared features, all local assets, script syntax and deployment manifest.`);
