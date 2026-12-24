// The learner's own history. It copies the shape of Git: commits with parents, named branches, uncommitted work.
export const nodeIds=['map','radar','test','bench','portal','door','library','conflict','leak','inspect','final'] as const;
export type NodeId=typeof nodeIds[number];
export type Snap={labs:NodeId[];ok:NodeId[]};
export type Commit={id:string;p:string|null;b:string;msg:string;s:Snap};
export type Journey={commits:Commit[];heads:Record<string,string>;cur:string;work:Snap;route:number;endings:string[]};
const root:Commit={id:'a000000',p:null,b:'main',msg:'Start the hunt',s:{labs:[],ok:[]}};
export const fresh=():Journey=>({commits:[root],heads:{main:root.id},cur:'main',work:root.s,route:0,endings:[]});
export const head=(j:Journey)=>j.commits.find(c=>c.id===j.heads[j.cur])!;
export const dirty=(j:Journey)=>j.work.labs.filter(x=>!head(j).s.labs.includes(x));
const add=(list:NodeId[],id:NodeId)=>list.includes(id)?list:[...list,id];
export const doLab=(j:Journey,id:NodeId):Journey=>j.work.labs.includes(id)?j:{...j,work:{...j.work,labs:add(j.work.labs,id)}};
export function commit(j:Journey,id:NodeId,msg:string):Journey{
  if(j.work.ok.includes(id))return j;
  const n=j.commits.length,s={labs:j.work.labs,ok:add(j.work.ok,id)};
  const hash=((n*2654435761)>>>0).toString(16).padStart(8,'0').slice(0,7);
  return {...j,commits:[...j.commits,{id:hash,p:j.heads[j.cur],b:j.cur,msg,s}],heads:{...j.heads,[j.cur]:hash},work:s};
}
export function branchFrom(j:Journey,id:string):Journey{
  let n=1;while(j.heads['retry-'+n])n++;
  const c=j.commits.find(x=>x.id===id)!,name='retry-'+n;
  return {...j,heads:{...j.heads,[name]:id},cur:name,work:c.s};
}
export const switchTo=(j:Journey,name:string):Journey=>({...j,cur:name,work:j.commits.find(c=>c.id===j.heads[name])!.s});
export function load(raw:string|null,old:string|null):Journey{
  try{const j=JSON.parse(raw||'null');
    const snap=(s:any)=>!!s&&[s.labs,s.ok].every(l=>Array.isArray(l)&&l.every((x:any)=>nodeIds.includes(x)));
    if(j&&Array.isArray(j.commits)&&j.commits.every((c:any)=>typeof c.id==='string'&&typeof c.msg==='string'&&typeof c.b==='string'&&snap(c.s)&&(c.p===null||j.commits.some((x:any)=>x.id===c.p)))&&j.heads?.[j.cur]&&Object.values(j.heads).every(h=>j.commits.some((c:any)=>c.id===h))&&snap(j.work)&&[0,1,2].includes(j.route)&&Array.isArray(j.endings))return j;
  }catch{}
  const j=fresh();
  // Exercises finished in the earlier version of this guide arrive as uncommitted work.
  try{const v3=JSON.parse(old||'null');if(Array.isArray(v3)&&v3.length===7)j.work={labs:nodeIds.slice(0,7).filter((_,i)=>v3[i]===1),ok:[]};}catch{}
  return j;
}
