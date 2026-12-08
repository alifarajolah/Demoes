import {readFile,writeFile} from 'node:fs/promises';
const file=new URL('./dist/demo.js',import.meta.url);
const text=(await readFile(file,'utf8')).replaceAll('[1-5]','[1-9]');
await writeFile(file,text);
