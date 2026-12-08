export const isoDay=()=>new Date().toISOString().slice(0,10);
export function moveItem(items,id,stage){return items.map(item=>item.id===id?{...item,stage}:item)}
export function funnelTotal(items){return items.reduce((sum,item)=>sum+Number(item.amount||0),0)}
export function completion(items){return items.length?Math.round(items.filter(x=>x.stage==='done').length/items.length*100):0}
export function transitionRequest(item,action){
 const next=action==='approve'?{new:'review',review:'approved',returned:'review'}[item.stage]:action==='return'&&item.stage!=='archived'?'returned':action==='archive'?'archived':null;
 if(!next)return item;
 return {...item,stage:next,history:[...(item.history||[]),{stage:next,at:new Date().toISOString()}]};
}
export function slotAvailable(reservations,service,date,time,specialist){return !reservations.some(r=>r.service===service&&r.date===date&&r.time===time&&r.status!=='cancelled'&&(!specialist||!r.specialist||r.specialist===specialist))}
export function completeLesson(progress,course,index){const current=progress[course]||{lessons:[],score:null};return {...progress,[course]:{...current,lessons:[...new Set([...current.lessons,index])]}}}
export function reportRows(department='all',period='month'){
 const factor=period==='week'?.32:period==='quarter'?2.7:1;
 return [{name:'فروش',code:'sales',revenue:184,orders:26},{name:'خدمات',code:'services',revenue:96,orders:18},{name:'پشتیبانی',code:'support',revenue:52,orders:14}].filter(r=>department==='all'||r.code===department).map(r=>({...r,revenue:Math.round(r.revenue*factor),orders:Math.round(r.orders*factor)}));
}
