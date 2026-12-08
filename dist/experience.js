export const cleanCopy=value=>String(value??'').replace(/\.{3,}|…/g,'').replace(/[.۔](?=\s|$)/g,'');

export function installExperience(){
 let queued=false;
 function polish(){
  queued=false;
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
   if(node.parentElement?.closest('script,style,pre,code,textarea,[contenteditable=true]'))continue;
   const next=cleanCopy(node.nodeValue);
   if(next!==node.nodeValue)node.nodeValue=next;
  }
  for(const field of document.querySelectorAll('[placeholder]')){
   const old=field.getAttribute('placeholder'),next=cleanCopy(old);
   if(old!==next)field.setAttribute('placeholder',next);
  }
 }
 const schedule=()=>{if(!queued){queued=true;queueMicrotask(polish)}};
 for(const type of ['click','input','change','submit','keydown'])document.addEventListener(type,schedule,true);
 window.addEventListener('hashchange',schedule);
 document.addEventListener('keydown',event=>{
  if(event.key!=='Tab')return;
  const dialog=document.querySelector('.x-modal');if(!dialog)return;
  const fields=[...dialog.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea')].filter(el=>!el.disabled);
  const first=fields[0],last=fields.at(-1);
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus()}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus()}
 });
 document.addEventListener('pointerdown',event=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const target=event.target.closest('button,.btn,.button,.open-demo');
  if(!target||target.disabled||target.closest('.mini-page'))return;
  const box=target.getBoundingClientRect(),size=Math.max(box.width,box.height)*1.8;
  const ripple=document.createElement('span');
  ripple.className='interaction-ripple';
  ripple.setAttribute('aria-hidden','true');
  ripple.style.cssText=`width:${size}px;height:${size}px;left:${event.clientX-box.left-size/2}px;top:${event.clientY-box.top-size/2}px`;
  target.classList.add('has-ripple');target.append(ripple);
  ripple.addEventListener('animationend',()=>ripple.remove(),{once:true});
 });
 polish();
}
