import React,{useEffect,useRef,useState} from 'react';
import {sources,stops} from './content';
import {Btn,Choices,Copy,Link,Notice,challenges,labs} from './labs';
import {ConflictQuest,FinalHunt,InspectQuest,LeakQuest} from './quests';
import {Q,checkpoints,labels,routes} from './checkpoints';
import {Journey,NodeId,branchFrom,commit,dirty,doLab,fresh,head,nodeIds,switchTo} from './journey';

const quests={
 conflict:{title:'Two people changed the same line',from:'portal',text:'Side branch from the Time portal. Merges usually go through without help. This is what to do when one stops.'},
 leak:{title:'A key is in the repo',from:'door',text:'Side branch from the Teleportation door. A revert or a delete does not make a pushed secret private again.'},
 inspect:{title:'Read a skill before you trust it',from:'library',text:'Side branch from the Private library. A shared skill is a set of instructions your agent will follow, so read it as you would read code.'},
 final:{title:'The Friday deadline',from:'library',text:'The last stop puts the whole method to work on a job you have not seen.'}
} as Record<string,{title:string;from:NodeId;text:string}>;
const spots:Record<NodeId,[number,number]>={map:[42,42],radar:[130,42],test:[218,42],bench:[306,42],portal:[306,150],door:[218,150],library:[130,150],final:[42,150],conflict:[262,244],leak:[174,244],inspect:[86,244]};
const trunk='M42 42H306C362 42 362 150 306 150H42',spurs=['M306 150Q306 244 262 244','M218 150Q218 244 174 244','M130 150Q130 244 86 244'];

function TrailMap({at,j,go}:{at:NodeId;j:Journey;go:(id:NodeId)=>void}){
 const on=(id:NodeId)=>routes[j.route].stops.includes(id)||!checkpointed(id);
 return <nav className="avc-map" aria-label="Trail map"><svg viewBox="0 0 360 290" aria-hidden="true"><path d={trunk}/>{spurs.map(d=><path key={d} d={d} className="spur"/>)}</svg>
 {nodeIds.map(id=>{const i=nodeIds.indexOf(id),ok=j.work.ok.includes(id),lab=j.work.labs.includes(id);return <button key={id} type="button" style={{left:`${spots[id][0]/3.6}%`,top:`${spots[id][1]/2.9}%`}} data-ok={ok} data-lab={lab} data-off={!on(id)} data-side={i>6&&i<10} aria-current={at===id?'step':undefined} onClick={()=>go(id)}><i aria-hidden="true">{ok?'✓':i<7?i+1:id==='final'?'★':'+'}</i><span>{labels[id]}</span><em>{ok?', checkpoint saved':lab?', exercise done, not committed':''}</em></button>;})}</nav>;
}
const checkpointed=(id:NodeId)=>nodeIds.indexOf(id)<7;

function Question({q,name,onPick,pick}:{q:Q;name:string;pick:number;onPick:(i:number)=>void}){
 return <fieldset className="avc-q"><legend>{q.q}</legend><div className="avc-stack">{q.o.map(([t],i)=><button key={t} type="button" className="avc-btn" id={`${name}-${i}`} aria-pressed={pick===i} disabled={pick>=0&&pick!==i} data-right={pick===i&&i===q.a} data-wrong={pick===i&&i!==q.a} onClick={()=>pick<0&&onPick(i)}>{t}</button>)}</div>{pick>=0&&<Notice good={pick===q.a}>{q.o[pick][1]}</Notice>}</fieldset>;
}
function Checkpoint({i,labDone,saved,save}:{i:number;labDone:boolean;saved:boolean;save:(how:string)=>void}){
 const c=checkpoints[i],[open,setOpen]=useState(false),[picks,setPicks]=useState([-1,-1]),[det,setDet]=useState(-1),[again,setAgain]=useState(false);
 const answered=picks.every(p=>p>=0),clean=picks.every((p,k)=>p===c.qs[k].a),testOut=!labDone;
 if(saved&&!again)return <section className="avc-check" data-saved="true"><h3>Checkpoint saved</h3><p>This stop is committed to your log. You can branch from it at any time.</p><Btn onClick={()=>{setAgain(true);setOpen(true);setPicks([-1,-1]);setDet(-1);}}>Practise the questions again</Btn></section>;
 if(!labDone&&!open&&!again)return <section className="avc-check"><h3>Checkpoint</h3><p>Finish the exercise above to open this checkpoint. Already know this stop? Test out by getting both questions right first time.</p><Btn onClick={()=>setOpen(true)}>Test out</Btn></section>;
 return <section className="avc-check"><h3>Checkpoint: {stops[i].name}</h3><p>{again?'Practice only. Your saved checkpoint stays as it is.':testOut?'Both right first time, and the stop is yours.':'Two questions. Miss one and you take a short detour, then come back.'}</p>
 <Question q={c.qs[0]} name={`q${i}a`} pick={picks[0]} onPick={p=>setPicks([p,picks[1]])}/>
 {picks[0]>=0&&<Question q={c.qs[1]} name={`q${i}b`} pick={picks[1]} onPick={p=>setPicks([picks[0],p])}/>}
 {answered&&clean&&(again?<Btn onClick={()=>setAgain(false)}>Done</Btn>:<Btn kind="avc-primary" onClick={()=>save(testOut?'tested out':'')}>Commit this checkpoint</Btn>)}
 {answered&&!clean&&<div className="avc-detour"><h4>Detour: {c.detour.title}</h4><p>{c.detour.text}</p>
  <Question q={c.detour.q} name={`q${i}d`} pick={det} onPick={setDet}/>
  {det>=0&&det!==c.detour.q.a&&<Btn onClick={()=>setDet(-1)}>Try that one again</Btn>}
  {det===c.detour.q.a&&(again?<Btn onClick={()=>setAgain(false)}>Done</Btn>:testOut?<p><b>Good recovery.</b> Testing out needs both right first time, so do the exercise above and this checkpoint will open for you to commit.</p>:<Btn kind="avc-primary" onClick={()=>save('via detour')}>Rejoin the trail and commit</Btn>)}
 </div>}</section>;
}

function History({j,write,CopyButton}:{j:Journey;write:(j:Journey)=>void;CopyButton:Copy}){
 const [ask,setAsk]=useState<null|{text:string;next:Journey}>(null),names=Object.keys(j.heads),rows=[...j.commits].reverse(),H=62,W=14,pending=dirty(j),now=head(j);
 const y=(id:string)=>rows.findIndex(c=>c.id===id)*H+22,x=(b:string)=>8+Math.max(0,names.indexOf(b))*W;
 const move=(next:Journey)=>pending.length?setAsk({text:`Uncommitted: ${pending.map(p=>labels[p]).join(', ')}. Moving now discards that.`,next}):write(next);
 const line:string[]=[];for(let c:typeof now|undefined=now;c;c=j.commits.find(k=>k.id===c!.p))line.unshift(`- ${c.id} ${c.msg}`);
 const log=`# My treasure hunt log\n\nBranch: ${j.cur}\nRoute: ${routes[j.route].name}\nCheckpoints: ${j.work.ok.length}\n\n${line.join('\n')}`;
 return <aside className="avc-log" aria-labelledby="log-title"><h2 id="log-title">Your checkpoint log</h2>
 <p>On branch <code>{j.cur}</code>. {pending.length?`Not committed yet: ${pending.map(p=>labels[p]).join(', ')}.`:'Nothing to commit.'}</p>
 {names.length>1&&<Choices label="Switch branch" items={names} value={names.indexOf(j.cur)} choose={i=>names[i]!==j.cur&&move(switchTo(j,names[i]))}/>}
 {ask&&<div role="alert" className="avc-notice"><p>{ask.text}</p><div className="avc-actions"><Btn onClick={()=>{write(ask.next);setAsk(null);}}>Discard and move</Btn><Btn kind="avc-primary" onClick={()=>setAsk(null)}>Stay here</Btn></div></div>}
 <div className="avc-graph" style={{paddingInlineStart:names.length*W+8}}><svg width={names.length*W+8} height={rows.length*H} aria-hidden="true">
  {rows.map(c=>c.p&&<path key={c.id} d={`M${x(c.b)} ${y(c.id)}V${y(c.p)-H/2}Q${x(c.b)} ${y(c.p)} ${x(j.commits.find(k=>k.id===c.p)!.b)} ${y(c.p)}`} data-lane={names.indexOf(c.b)%4}/>)}
  {rows.map(c=><circle key={c.id} cx={x(c.b)} cy={y(c.id)} r={c.id===now.id?6:4.5} data-head={c.id===now.id}/>)}</svg>
  <ol>{rows.map(c=><li key={c.id} style={{height:H}}><span><b>{c.msg}</b><small><code>{c.id}</code>{names.filter(n=>j.heads[n]===c.id).map(n=><mark key={n}>{n}{n===j.cur?' (you)':''}</mark>)}</small></span><button type="button" disabled={names.length>5} aria-label={`Branch from ${c.msg}`} onClick={()=>move(branchFrom(j,c.id))}>Branch</button></li>)}</ol></div>
 <p className="avc-tip">Branch from any checkpoint to redo what follows. Your first attempt stays on its own branch. This log copies how Git works, but it is not a real repository.</p>
 <CopyButton text={log} label="Copy my log"/></aside>;
}

export function Guide({j,write,storageCopy,CopyButton,sampleHref,sampleImage}:{j:Journey;write:(f:(j:Journey)=>Journey)=>void;storageCopy:string;CopyButton:Copy;sampleHref:string;sampleImage:string}){
 const route=routes[j.route],fromHash=()=>nodeIds.find(n=>'#'+n===window.location.hash);
 const [at,setAt]=useState<NodeId>(()=>fromHash()||route.stops.find(s=>!j.work.ok.includes(s))||'final'),[tool,setTool]=useState(0),[ask,setAsk]=useState(false),[epoch,setEpoch]=useState(0);
 const heading=useRef<HTMLHeadingElement>(null);
 const show=(id:NodeId)=>{setAt(id);window.requestAnimationFrame(()=>{heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({block:'start'});});};
 function go(id:NodeId){if(window.location.hash==='#'+id)show(id);else window.location.hash=id;}
 useEffect(()=>{const f=()=>{const id=fromHash();if(id)show(id);};window.addEventListener('hashchange',f);return()=>window.removeEventListener('hashchange',f);},[]);
 const i=nodeIds.indexOf(at),stop=i<7?stops[i]:null,Lab=stop?labs[i]:null,quest=quests[at],ok=j.work.ok.includes(at);
 const passed=route.stops.filter(s=>j.work.ok.includes(s)).length,next=route.stops.find(s=>s!==at&&!j.work.ok.includes(s)&&route.stops.indexOf(s)>route.stops.indexOf(at))||route.stops.find(s=>s!==at&&!j.work.ok.includes(s))||(at==='final'?null:'final' as NodeId);
 const side=(Object.keys(quests) as NodeId[]).find(k=>k!=='final'&&quests[k].from===at);
 const questPass=()=>write(x=>commit(doLab(x,at),at,at==='final'?'Finish: the Friday deadline':`Side branch: ${labels[at]}`));
 return <div className="avc">
 <header className="avc-hero"><div><h1>The GitHub treasure hunt</h1><p>Give AI a job. Find a tool, test it on a small document, keep what works, and carry the recipe to your next device with GitHub.</p>
 <fieldset className="avc-routes"><legend>Choose your route</legend>{routes.map((r,k)=><button key={r.name} type="button" aria-pressed={j.route===k} onClick={()=>{write(x=>({...x,route:k}));if(!r.stops.includes(at))go(r.stops.find(s=>!j.work.ok.includes(s))||r.stops[0]);}}><b>{r.name}</b><span>{r.who}. {r.stops.length} stops.</span></button>)}</fieldset></div>
 <div><TrailMap at={at} j={j} go={go}/><p className="avc-count" aria-live="polite">{passed} of {route.stops.length} checkpoints saved on this route</p></div></header>
 <div className="avc-layout"><main className="avc-main" key={`${at}-${epoch}-${j.cur}`}>
 {stop&&Lab?<><div className="avc-overview"><span className="avc-kicker">Stop {i+1} · {stop.name}</span><h2 ref={heading} tabIndex={-1}>{stop.title}</h2><p><strong>Goal:</strong> {stop.aim}</p><p>{stop.prose}</p><p className="avc-metaphor">{stop.pin}</p><Link href={`${sources[0][1]}&t=${stop.t}s`}>Watch the source at {stop.source}</Link></div>
 <section aria-labelledby="lab-title" className="avc-lab"><h3 id="lab-title">{challenges[i]}</h3><Lab pass={()=>write(x=>doLab(x,at))} CopyButton={CopyButton} tool={tool} setTool={setTool} sampleHref={sampleHref} sampleImage={sampleImage}/>{j.work.labs.includes(at)&&!ok&&<p className="avc-complete">Exercise done. Pass the checkpoint below to commit it.</p>}</section>
 <dl className="avc-notes">{stop.notes.map(([n,d])=><div key={n}><dt>{n}</dt><dd>{d}</dd></div>)}</dl>
 <Checkpoint i={i} labDone={j.work.labs.includes(at)} saved={ok} save={how=>write(x=>commit(x,at,`Checkpoint: ${stop.name}${how?` (${how})`:''}`))}/>
 {side&&<div className="avc-fork"><div><b>Optional side branch: {quests[side].title}</b><p>{quests[side].text.split('. ').slice(1).join('. ')}</p></div><Btn onClick={()=>go(side)}>{j.work.ok.includes(side)?'Visit again':'Take the side branch'}</Btn></div>}</>
 :<><div className="avc-overview"><span className="avc-kicker">{at==='final'?'Final hunt':'Side branch'}</span><h2 ref={heading} tabIndex={-1}>{quest.title}</h2><p>{quest.text}</p></div>
 <section className="avc-lab" aria-label="Exercise">{at==='conflict'?<ConflictQuest pass={questPass}/>:at==='leak'?<LeakQuest pass={questPass}/>:at==='inspect'?<InspectQuest pass={questPass}/>:<FinalHunt pass={questPass} endings={j.endings} addEnding={id=>write(x=>x.endings.includes(id)?x:{...x,endings:[...x.endings,id]})}/>}{ok&&<p className="avc-complete">✓ Committed to your log</p>}</section></>}
 <div className="avc-paging">{quest&&at!=='final'&&<Btn onClick={()=>go(quest.from)}>Back to {labels[quest.from]}</Btn>}{next&&<Btn kind={ok?'avc-primary':''} onClick={()=>go(next)}>{ok?'Next':'Skip ahead'}: {labels[next]}</Btn>}</div>
 {!next&&ok&&<Notice good>Route complete. Next time: one job, one shortlist, one fair test, one saved recipe.</Notice>}</main>
 <History j={j} write={n=>write(()=>n)} CopyButton={CopyButton}/></div>
 <footer className="avc-footer"><details><summary>Sources and further reading</summary><p>Based on the video’s treasure map, test plot, time portal and teleportation door. The activities use made-up listings and sample results.</p><ul>{sources.map(([label,href])=><li key={href}><Link href={href}>{label}</Link></li>)}</ul></details><div className="avc-footbar"><small>{storageCopy}</small>{ask?<div className="avc-actions"><Btn kind="avc-primary" onClick={()=>{write(fresh);setEpoch(epoch+1);setAsk(false);go('map');}}>Clear every branch</Btn><Btn onClick={()=>setAsk(false)}>Keep progress</Btn></div>:<Btn onClick={()=>setAsk(true)}>Reset progress</Btn>}</div></footer>
 </div>;
}
