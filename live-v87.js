export const layerNames87={scoreboard:'Bảng tỷ số',logo:'Logo Dũng Sport',ticker:'Chạy chữ',info:'Thông tin trận',sponsor:'Nhà tài trợ'};
export const defaults87={
 scoreboard:{x:2.118644,y:3.012048,scale:100,w:740,h:250},
 logo:{x:98.4,y:2.3,scale:100,w:134.4,h:134.4},
 ticker:{x:0,y:100,scale:100,w:1920,h:60},
 info:{x:0,y:86,scale:100,w:560,h:50},
 sponsor:{x:100,y:78,scale:100,w:360,h:50}
};
export function layer87(d,k){return ['info','sponsor'].includes(k)?d.liveLayers?.[k]===true:d.liveLayers?.[k]!==false}
const bound=(v,min,max,f)=>v!==null&&v!==''&&Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):f;
export function layout87(k,v){
 const d=defaults87[k];const scale=bound(v?.scale,30,k==='ticker'?100:150,d.scale);const w=d.w*scale/100,h=d.h*scale/100;
 const x=bound(v?.x,0,100,d.x),y=bound(v?.y,0,100,d.y);
 return {x,y,scale,left:(1920-w)*x/100,top:(1080-h)*y/100,w,h};
}
export const teamKey=s=>String(s||'').normalize('NFC').toLocaleLowerCase('vi').trim().replace(/\s+/g,' ');
export const validLogo=s=>typeof s==='string'&&s.length<=120000&&/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(s);
export function teamMatch(teams,name){return teams.find(t=>teamKey(t.name)===teamKey(name))}
export function validateLibrary(v){
 if(!Array.isArray(v)||v.length>30)throw Error('Dữ liệu giải không hợp lệ (tối đa 30 giải)');
 const keys=new Set();return v.map(g=>{
  const name=String(g?.name||'').trim();if(!name||name.length>120||keys.has(teamKey(name))||!Array.isArray(g.teams)||g.teams.length>80)throw Error('Giải hoặc số đội không hợp lệ');
  keys.add(teamKey(name));const names=new Set();
  return {name,teams:g.teams.map(t=>{const n=String(t?.name||'').trim();if(!n||n.length>100||names.has(teamKey(n))||!validLogo(t.logo))throw Error('Tên đội / logo không hợp lệ hoặc trùng');names.add(teamKey(n));return {name:n,logo:t.logo};})};
 });
}
