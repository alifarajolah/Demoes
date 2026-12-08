import {strict as assert} from 'node:assert';
import {access,readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {sites} from './dist/data.js';
import {normalizeText} from './dist/icons.js';
await import('./domain-tests.mjs');
const ids=new Set();assert.equal(sites.length,13);assert.equal(sites.filter(s=>s.group==='company').length,2);assert.equal(sites.filter(s=>s.group==='structures').length,6);
for(const site of sites){
 assert(!ids.has(site.id));ids.add(site.id);
 assert(site.features.length>=(site.engine?8:14));assert(site.products.length>=(site.engine?0:8));
 await access(new URL(`./dist/demos/${site.id}/index.html`,import.meta.url));
 await access(new URL(`./dist/assets/${site.hero}`,import.meta.url));
 const products=new Set();
 for(const p of site.products){assert(!products.has(p.id));products.add(p.id);assert(p.price>0);await access(new URL(`./dist/assets/${p.image}`,import.meta.url));if(site.id==='bama'){assert(p.year>1300);assert(p.km>=0);assert(p.city);}}
}
for(const file of ['demo.js','hub.js','data.js','icons.js','experience.js','extended-data.js','domain.js','showcase.js','systems.js','hub-extra.js']){const result=spawnSync(process.execPath,['--check',`dist/${file}`],{encoding:'utf8'});assert.equal(result.status,0,result.stderr);}
const hub=await readFile(new URL('./dist/hub.js',import.meta.url),'utf8'),demo=await readFile(new URL('./dist/demo.js',import.meta.url),'utf8');
assert.equal(normalizeText('تأمین ۲۰۷'),normalizeText('تامین 207'));
assert.equal(normalizeText('كالا ١٢'),normalizeText('کالا ۱۲'));
assert(!demo.includes('fetch('),'Demo registrations must stay local.');
try{const manifest=JSON.parse(await readFile(new URL('./.openai/hosting.json',import.meta.url),'utf8'));assert.equal(manifest.static.directory,'dist');assert.equal(manifest.project_id,'appgprj_6b17164385948191b4d743de88eced0b')}catch(e){if(e.code!=='ENOENT')throw e}
for(const file of ['index.html',...sites.map(s=>`demos/${s.id}/index.html`)]){const html=await readFile(new URL('./dist/'+file,import.meta.url),'utf8');for(const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)){if(/^(?:https?:|data:)/.test(match[1]))continue;await access(new URL(match[1],new URL('./dist/'+file,import.meta.url)))}}
const workflow=await readFile(new URL('./.github/workflows/pages.yml',import.meta.url),'utf8');assert(workflow.includes('path: dist'));assert(workflow.includes('needs: build'));assert(workflow.includes('PAGES_ARTIFACT_ID: ${{ needs.build.outputs.artifact_id }}'));assert(workflow.includes('node test.mjs'));
console.log(`Passed: ${sites.length} independent demos, 2 company projects, 6 structures, all assets and module syntax`);
