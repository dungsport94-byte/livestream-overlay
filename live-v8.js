// Các hàm dùng chung cho máy điều khiển và overlay. Không ghi Firebase.
export const clamp=(n,min,max,fallback)=>Number.isFinite(Number(n))&&n!==null&&n!==''?Math.min(max,Math.max(min,Number(n))):fallback;
export const sceneOf=d=>['pre','live','ads','result','break','lineupA','lineupB','lineupBoth'].includes(d.scene)?d.scene:'live';
export const layerOn=(d,key)=>d.liveLayers?.[key]!==false;
export function safeSource(source,kind='image'){
  if(typeof source!=='string')return '';
  if(kind==='image'&&/^data:image\/(?:jpeg|png|webp);base64,/.test(source)&&source.length<=220000)return source;
  try{const u=new URL(source);if(u.protocol==='https:'&&!u.username&&!u.password)return u.href;}catch{}
  return '';
}
export function adItems(d){
  return Object.entries(d.adsLibrary||{}).filter(([id,x])=>/^[a-zA-Z0-9_-]+$/.test(id)&&x&&safeSource(x.source,x.kind==='video'?'video':'image')).map(([id,x])=>({...x,id,kind:x.kind==='video'?'video':'image'})).sort((a,b)=>(+a.order||0)-(+b.order||0)||a.id.localeCompare(b.id)).slice(0,20);
}
export const adDuration=(x,d)=>x.kind==='video'?clamp(x.seconds,1,600,60):clamp(d.adSeconds,5,30,10);
export function adFrame(d,now=Date.now()){
  const items=adItems(d);if(!items.length)return null;
  let index=items.findIndex(x=>x.id===d.adSelected);if(index<0)index=0;
  const elapsed=d.adStart>0?Math.max(0,(now-d.adStart)/1000):0;
  if(!d.adAuto)return {item:items[index],index,elapsed,cycle:0};
  const rotated=items.slice(index).concat(items.slice(0,index));
  const total=rotated.reduce((n,x)=>n+adDuration(x,d),0);
  let remaining=elapsed%total,cycle=Math.floor(elapsed/total);
  for(const item of rotated){const length=adDuration(item,d);if(remaining<length)return {item,index:items.indexOf(item),elapsed:remaining,cycle};remaining-=length;}
  return {item:items[index],index,elapsed:0,cycle};
}
export function tickerItems(d){
  const messages=d.ticker?.messages||{};
  return Array.from({length:10},(_,i)=>({id:String(i+1),text:typeof messages[i+1]==='string'?messages[i+1].trim().slice(0,500):''})).filter(x=>x.text);
}
export function tickerFrame(d,now=Date.now()){
  const items=tickerItems(d);if(!items.length)return null;
  let i=items.findIndex(x=>x.id===String(d.ticker?.active));if(i<0)i=0;
  if(d.ticker?.auto===true&&d.ticker?.start>0)i=(i+Math.floor(Math.max(0,now-d.ticker.start)/(1000*clamp(d.ticker.interval,10,120,30))))%items.length;
  return items[i];
}
