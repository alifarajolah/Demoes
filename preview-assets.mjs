import {writeFile} from 'node:fs/promises';
import {extendedSites} from './dist/extended-data.js';
const dest=new URL('./dist/assets/',import.meta.url);
const rect=(x,y,w,h,fill='#fff',rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const text=(x,y,value,size=14,color='#748091')=>`<text x="${x}" y="${y}" font-family="Tahoma,Arial,sans-serif" font-size="${size}" fill="${color}">${value}</text>`;
for(const s of extendedSites.filter(x=>x.engine==='system')){
 let body='';
 if(s.id==='insight'){
  for(let i=0;i<4;i++)body+=rect(40+i*185,110,167,100)+rect(58+i*185,128,28,28,s.soft)+text(58+i*185,188,[124,78,32,96][i],27,'#27354c');
  body+=rect(40,235,510,260)+rect(575,235,205,260)+text(65,272,'Performance',18,'#27354c');
  [88,115,73,170,140,188,153,206].forEach((h,i)=>body+=rect(72+i*56,470-h,26,h,i===5?s.accent:'#d5d0fb',5));
  body+='<circle cx="678" cy="365" r="58" fill="none" stroke="#eeeaf9" stroke-width="18"/><circle cx="678" cy="365" r="58" fill="none" stroke="'+s.accent+'" stroke-width="18" stroke-dasharray="270 365"/>';
 }else if(['crm','workspace'].includes(s.id)){
  for(let i=0;i<4;i++){body+=rect(40+i*188,110,170,414,'#eaf0f5')+rect(55+i*188,128,72,8,['#76b6d0','#d3ac6f','#9d8bd9','#72aa8d'][i],4);for(let j=0;j<3-(i%2);j++)body+=rect(52+i*188,158+j*110,146,94)+rect(65+i*188,173+j*110,99,7,'#c7d2db',3)+rect(65+i*188,191+j*110,66,6,'#e4e9ef',3)+rect(65+i*188,219+j*110,42,16,s.soft,4)+`<circle cx="${178+i*188}" cy="${227+j*110}" r="10" fill="${s.accent}33"/>`;}
 }else if(s.id==='workflow'){
  body+=rect(40,110,450,425)+rect(515,110,265,425)+text(67,148,'Request inbox',20,'#25334b');
  for(let i=0;i<5;i++)body+=rect(62,176+i*63,407,49,i===1?s.soft:'#f5f7fa')+rect(77,191+i*63,22,22,s.accent+'22',5)+rect(116,188+i*63,178,7,'#c8d3df',3)+rect(116,204+i*63,96,6,'#dfe6ed',3);
  for(let i=0;i<4;i++)body+=`<circle cx="550" cy="${170+i*80}" r="13" fill="${i<2?s.accent:'#dce4ef'}"/>`+rect(579,162+i*80,158,8,'#cbd7e2',3)+(i<3?'<path d="M550 '+(188+i*80)+'v43" stroke="#d5deeb" stroke-width="2"/>':'');
 }else if(s.id==='academy'){
  for(let i=0;i<3;i++){const x=40+i*250;body+=rect(x,110,229,340)+rect(x+13,123,203,145,['#f5d6b7','#c8dbe5','#d6c9df'][i])+`<circle cx="${x+114}" cy="196" r="35" fill="#ffffff99"/><path d="m${x+107} 181 23 15-23 15Z" fill="${s.accent}"/>`+rect(x+21,293,170,10,'#bac8d1',4)+rect(x+21,317,125,7,'#e1e7eb',3)+rect(x+21,362,99,28,s.accent,5);}
 }else{
  body+=rect(40,110,230,410)+rect(295,110,485,410);
  for(let i=0;i<3;i++)body+=rect(58,132+i*94,195,77,i===0?s.soft:'#f5f6fa')+rect(74,149+i*94,30,30,s.accent+'33',7)+rect(118,153+i*94,105,7,'#c5cbd6',3);
  for(let row=0;row<5;row++)for(let col=0;col<7;col++)body+=rect(315+col*63,168+row*61,48,44,(row===2&&col===3)?s.accent:(row+col)%5===0?s.soft:'#f1f4f8',6);
 }
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="640" viewBox="0 0 1000 640">${rect(0,0,1000,640,'#f1f5f8',0)}${rect(818,0,182,640,'#172334',0)}${rect(0,0,818,77,'#fff',0)}${text(38,48,s.id.toUpperCase()+' / WORKSPACE',21,'#29394c')}${rect(602,25,177,28,'#f0f3f7',7)}${rect(847,30,35,35,s.accent,9)}${text(895,52,s.logo,18,'#fff')}${[0,1,2,3,4].map(i=>rect(844,112+i*59,128,34,i===0?s.accent:'#223145',6)).join('')}${body}${rect(40,560,740,34,'#e4ebf2',6)}</svg>`;
 await writeFile(new URL(s.hero,dest),svg);
}
let wheat='';for(let i=0;i<32;i++){const x=15+i*35,h=85+(i%6)*17;wheat+=`<g transform="translate(${x} ${570-h}) rotate(${i%2?7:-7})"><path d="M0 0v${h}" stroke="#d9bd70" stroke-width="3"/><g fill="#d9bd70">${Array.from({length:5},(_,j)=>`<ellipse cx="${j%2?8:-8}" cy="${j*13}" rx="5" ry="13" transform="rotate(${j%2?30:-30} ${j%2?8:-8} ${j*13})"/>`).join('')}</g></g>`;}
await writeFile(new URL('fields.svg',dest),`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="640" viewBox="0 0 1200 640"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#96b7a5"/><stop offset="1" stop-color="#d4ddad"/></linearGradient><linearGradient id="field" x2=".5" y2="1"><stop stop-color="#9eae61"/><stop offset="1" stop-color="#36593d"/></linearGradient></defs><rect width="1200" height="640" fill="url(#sky)"/><circle cx="955" cy="120" r="55" fill="#f2e3a8" opacity=".8"/><path d="M0 300q230-170 480 0t720-30v370H0Z" fill="#739076"/><path d="M0 400q330-220 620-20t580-50v310H0Z" fill="url(#field)"/><g fill="none" stroke="#e1cb76" opacity=".35" stroke-width="12"><path d="M-50 610q440-310 1230-130M40 680q440-310 1230-130M-150 540q440-310 1230-130"/></g>${wheat}<path d="M0 615q600-45 1200-10v35H0Z" fill="#2c4b35"/></svg>`);
console.log('Prepared 6 system previews and agricultural artwork');
