from pathlib import Path
base=Path(__file__).parent
for name in ['hub.js','demo.js']:
 p=base/'dist'/name;s=p.read_text(encoding='utf8')
 s="import {installExperience} from './experience.js';\n"+s
 s+='\ninstallExperience();\n'
 p.write_text(s,encoding='utf8')
p=base/'dist'/'index.html';s=p.read_text(encoding='utf8');s=s.replace('<link rel="stylesheet" href="hub.css">','<link rel="stylesheet" href="hub.css"><link rel="stylesheet" href="motion.css">');p.write_text(s,encoding='utf8')
p=base/'prepare.mjs';s=p.read_text(encoding='utf8');s=s.replace('<link rel="stylesheet" href="../../demo-readability.css">','<link rel="stylesheet" href="../../demo-readability.css"><link rel="stylesheet" href="../../motion.css">');p.write_text(s,encoding='utf8')
p=base/'README.md';s=p.read_text(encoding='utf8');s='\n'.join(line[:-1] if line.endswith('.') else line for line in s.split('\n'));p.write_text(s,encoding='utf8')
print('Enabled motion, interaction feedback and sentence punctuation cleanup.')
