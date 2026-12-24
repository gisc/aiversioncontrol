{
const $=s=>document.querySelector(s),stage=$('#stage'),KEY='aiversioncontrol.story.v1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fresh=()=>({done:{},ph:[],docs:false,tol:null,cup:'',saved:false,back:[],style:0,prs:{}});
let S=fresh(),cupURL='';
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.done&&Array.isArray(o.back)&&Array.isArray(o.ph)&&o.prs)S={...fresh(),...o};}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch{}};

/* The poster: everything the player decides ends up here. */
const changes=[
 {k:'title',a:'Coffee & Code',b:'SYNERGY BREW: Unleash Your Caffeinated Potential',bad:'The event has a new name that nobody has heard of.'},
 {k:'sub',a:'Bring a laptop and one annoying task',b:'Bring a laptop and one task you are tired of doing by hand'},
 {k:'where',a:'Room B2, Community Library',b:'Room 82, Community Library',bad:'It sends people to Room 82. The library has a Room B2.'},
 {k:'cost',a:'Free entry',b:'Tickets from $15',bad:'It asks for $15. The event is free.'},
 {k:'typo',a:'Everyone wellcome, no experience needed',b:'Everyone welcome, no experience needed'},
 {k:'step',a:'Step-free entrance on Lane 3',b:'',bad:'The step-free entrance has vanished, so some guests will not know how to get in.'}
];
function text(){const t={when:'Saturday 9 January, 10 am'};for(const c of changes)t[c.k]=S.done.time&&!S.back.includes(c.k)?c.b:c.a;
 if(S.prs.end)t.when='Saturday 9 January, 10 am to noon';if(S.prs.sign==='bad')t.cost='Free entry for members only';if(S.prs.sign)t.sign='Sign up at the library desk';if(S.prs.photo)t.photo='Photo: the organisers';return t;}
function poster(style=S.style,t=text()){const img=S.done.map&&cupURL?`<img src="${cupURL}" alt="Your cut-out coffee cup">`:'<div class="none">Photo still has its background</div>';
 return `<div class="poster s${style}"><h3>${esc(t.title)}</h3>${['sub','when','where','cost','typo','step','sign','photo'].filter(k=>t[k]).map(k=>`<p>${k==='when'?'<b>'+esc(t[k])+'</b>':esc(t[k])}</p>`).join('')}${img}</div>`;}

const face='<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="30" r="20" fill="#a5dcc8"/><path d="M6 24Q26 -8 46 24Z" fill="#f5b92e"/><path d="M1 25H51" stroke="#f5b92e" stroke-width="5" stroke-linecap="round"/><circle cx="19" cy="34" r="3" fill="#241012"/><circle cx="33" cy="34" r="3" fill="#241012"/><path d="M20 41q6 4 12 0" stroke="#241012" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>';
const scout=t=>`<div class="scout">${face}<p role="status">${t}</p></div>`;
const bind=(sel,f)=>stage.querySelectorAll(sel).forEach((b,i)=>b.addEventListener('click',()=>f(b.dataset.v??i,b)));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=(f,ms)=>{const h=location.hash;setTimeout(()=>location.hash===h&&f(),calm?0:ms);};
const show=(html,top=true)=>{stage.innerHTML=html;if(top){scrollTo(0,0);stage.focus({preventScroll:true});}};

/* Sample photo and a real, simple background remover */
const W=480,H=340;
function drawCup(c,mask){const g=c.getContext('2d',{willReadFrequently:true});g.clearRect(0,0,W,H);
 if(!mask){let a=g.createLinearGradient(0,0,W,120);a.addColorStop(0,'#4a7d95');a.addColorStop(1,'#7fafbf');g.fillStyle=a;g.fillRect(0,0,W,H);a=g.createLinearGradient(0,235,0,H);a.addColorStop(0,'#a8703f');a.addColorStop(1,'#7b4a27');g.fillStyle=a;g.fillRect(0,235,W,H);
  g.fillStyle='#6b9bae';g.fillRect(30,30,96,130);g.fillStyle='#94c1cd';g.fillRect(40,40,76,110);g.fillStyle='#6e4123';g.beginPath();g.ellipse(262,303,140,17,0,0,7);g.fill();}
 const f=(col,p)=>{g.fillStyle=mask?'#000':col;g.beginPath();p();g.fill();};
 g.lineWidth=22;g.strokeStyle=mask?'#000':'#e5e2da';g.beginPath();g.ellipse(338,190,40,42,0,-1.7,1.9);g.stroke();
 f('#dedbd2',()=>g.ellipse(230,292,128,17,0,0,7));
 let b=g.createLinearGradient(130,0,340,0);b.addColorStop(0,'#fffdf7');b.addColorStop(.62,'#efece3');b.addColorStop(1,'#d2c6b2');
 f(b,()=>{g.moveTo(130,112);g.bezierCurveTo(132,235,165,292,232,292);g.bezierCurveTo(300,292,334,235,336,112);g.closePath();});
 f('#d5d2c8',()=>g.ellipse(233,112,103,24,0,0,7));f('#4a2412',()=>g.ellipse(233,115,92,18,0,0,7));f('#c68a4e',()=>g.ellipse(233,116,50,9,0,0,7));f('#f2dcb4',()=>g.ellipse(233,116,28,5,0,0,7));
 f('#a8241d',()=>g.arc(222,205,27,0,7));f('#efece3',()=>g.arc(222,205,15,0,7));}
let src=null,truth=null;
function sample(){const c=document.createElement('canvas');c.width=W;c.height=H;drawCup(c,true);const m=c.getContext('2d').getImageData(0,0,W,H).data;truth=new Uint8Array(W*H);for(let i=0;i<truth.length;i++)truth[i]=m[i*4+3]>127;drawCup(c);src=c.getContext('2d').getImageData(0,0,W,H);}
function cut(cv,tol){const w=src.width,h=src.height,d=new Uint8ClampedArray(src.data),pal=[],seen=new Uint8Array(w*h),st=[];cv.width=w;cv.height=h;
 const add=(x,y)=>{const i=(y*w+x)*4;pal.push([d[i],d[i+1],d[i+2]]);};for(let k=0;k<14;k++){const x=Math.floor(k*(w-1)/13),y=Math.floor(k*(h-1)/13);add(x,0);add(x,h-1);add(0,y);add(w-1,y);}
 const hit=p=>{const i=p*4;for(const q of pal){const a=d[i]-q[0],b=d[i+1]-q[1],c=d[i+2]-q[2];if(a*a+b*b+c*c<tol*tol)return true;}return false;};
 const push=p=>{if(!seen[p]){seen[p]=1;if(hit(p))st.push(p);}};
 for(let x=0;x<w;x++){push(x);push((h-1)*w+x);}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1);}
 const gone=[];while(st.length){const p=st.pop(),x=p%w;gone.push(p);if(x)push(p-1);if(x<w-1)push(p+1);if(p>=w)push(p-w);if(p<w*(h-1))push(p+w);}
 for(const p of gone)d[p*4+3]=0;cv.getContext('2d').putImageData(new ImageData(d,w,h),0,0);
 if(!truth)return null;let left=0,eaten=0,cup=0;for(let p=0;p<truth.length;p++){const vis=d[p*4+3]>0;if(truth[p]){cup++;if(!vis)eaten++;}else if(vis)left++;}return{left:left/(truth.length-cup),eaten:eaten/cup};}
function remake(){if(!S.done.map)return;sample();const c=document.createElement('canvas');cut(c,S.tol||45);cupURL=S.cup||c.toDataURL();}
remake();

/* Hall */
function hall(){
 let sh='';for(let side=0;side<2;side++)for(let r=0;r<6;r++){const y=40+r*88;for(let i=0;i<9;i++){const x=side?1010+i*22:-8+i*22,n=(r*7+i*5+side*3)%5;sh+=`<rect x="${x}" y="${y+[0,9,4,14,6][n]}" width="17" height="${66-[0,9,4,14,6][n]}" rx="3" fill="${['#c9443a','#e2ac3a','#7fb8a4','#8d1c1c','#d9cdbb'][n]}"/><rect x="${x}" y="${y+26}" width="17" height="4" fill="#0003"/>`;}sh+=`<rect x="${side?1000:-20}" y="${y+66}" width="220" height="11" fill="#2c0709"/>`;}
 const arch=(x,fill,inner,lit)=>`<path d="M${x-112} 545V292a112 112 0 0 1 224 0V545Z" fill="#2c0709"/><g class="${lit?'lit':''}"><path d="M${x-92} 545V294a92 92 0 0 1 184 0V545Z" fill="${fill}"/>${inner}</g>${lit?`<path d="M${x-92} 545l-60 95h304l-60-95Z" fill="${fill}" opacity=".3"/>`:''}`;
 const map=`<path d="M310 330l58-20 64 20 58-20v130l-58 20-64-20-58 20Z" fill="#fff1cf"/><path d="M368 310v130M432 330v130" stroke="#d2ab6a" stroke-width="3"/><path d="M326 425q35-60 62-22t78-58" fill="none" stroke="#a8241d" stroke-width="6" stroke-dasharray="4 12" stroke-linecap="round"/><path d="M458 330l20 20m0-20l-20 20" stroke="#a8241d" stroke-width="7" stroke-linecap="round"/>`.replace(/<path/g,'<path transform="translate(-100 0)"');
 let rings='';for(let i=0;i<6;i++)rings+=`<circle cx="600" cy="385" r="${84-i*14}" fill="none" stroke="${i%2?'#fff':'#0e6a5c'}" stroke-width="5" stroke-dasharray="${40+i*22} ${16+i*3}" transform="rotate(${i*47} 600 385)"/>`;
 const time=rings+'<path d="M600 385V345M600 385l26 16" stroke="#241012" stroke-width="7" stroke-linecap="round"/>';
 const any='<rect x="808" y="292" width="184" height="253" fill="#8fd0ff"/><path d="M808 292a92 92 0 0 1 184 0Z" fill="#c8ebff"/><circle cx="940" cy="300" r="24" fill="#fff"/><path d="M808 480l46-62 36 40 44-70 58 88v70H808Z" fill="#3a8f7c"/><path d="M808 545V500q92-30 184 8v37Z" fill="#f6d36c"/><path d="M808 292a92 92 0 0 1 30-68V560l-30-15Z" fill="#c9443a"/><circle cx="828" cy="420" r="5" fill="#f5b92e"/>';
 const n=['map','time','door'].filter(k=>S.done[k]).length;
 show(`<section class="hall"><svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A red lacquer library with three arched doors"><rect width="1200" height="640" fill="#8d1c1c"/><path d="M200 0H1000V545H200Z" fill="#a8241d"/><path d="M200 545H1000L1200 640H0Z" fill="#5d1113"/>${sh}<path d="M170 0h34v560h-34zM996 0h34v560h-34z" fill="#c9443a"/><path d="M170 0h11v560h-11zM996 0h11v560h-11z" fill="#e06a55"/><rect x="380" y="38" width="440" height="104" rx="8" fill="#241012" stroke="#f5b92e" stroke-width="6"/><text x="600" y="112" text-anchor="middle" font-family="Noto Serif TC,serif" font-weight="900" font-size="66" fill="#f5b92e" letter-spacing="26" dx="13">藏經閣</text>${arch(300,'#f5b92e',map,true)}${arch(600,'#a5dcc8',time,true)}${arch(900,'#8fd0ff',any,true)}</svg>
 <div class="doors"></div></section>
 <section class="intro"><div class="wrap two"><div><h1>${n===3?'All three doors are open':'Your poster is due at 8 am'}</h1></div><div>${n===3?'<p>The poster is finished. Go and see it in daylight.</p>':n?'<p>Your choices are saved. Pick the next door.</p>':'<p>It is 11.40 pm. The cup photo has an ugly background, the text needs work, and the shop that prints it opens at eight. You cannot code.</p><p>Behind these doors is a library where people give away the things they build. Even the <a style="color:inherit" href="https://github.com/chrislgarry/Apollo-11" target="_blank" rel="noopener">Apollo 11 guidance code</a> is on its shelves. You get in with one sentence, spoken to an AI scout.</p>'}
 <div class="row"><a class="go" href="#${n===3?'morning':!S.done.map?'map':!S.done.time?'time':'door'}">${n===3?'See the poster':n?'Open the next door':'Open the first door'}</a>${n?'<button class="alt" id="again">Restart the night</button>':''}</div></div></div></section>`);
 const d=$('.doors'),svg=$('.hall svg');const place=()=>{if(!d.isConnected)return;const r=svg.getBoundingClientRect(),k=Math.max(r.width/1200,r.height/640);d.innerHTML=[['map','藏寶圖','Treasure map',300],['time','時間門','Time door',600],['door','任意門','Anywhere door',900]].map(([h,z,e,x])=>{const l=r.width/2+(x-600)*k;return `<a href="#${h}" aria-label="${e}" style="left:${l}px;width:${190*k}px"></a><div class="cap" style="left:${l}px;width:${280*k}px"><b lang="zh-Hant">${z}</b>${S.done[h]?'✓ ':''}${e}</div>`;}).join('');};
 place();const roHall=new ResizeObserver(place);roHall.observe(svg);
 $('#again')?.addEventListener('click',()=>{S=fresh();cupURL='';keep();hall();mark();});
}

/* Door 1: map */
const phrases={job:'that remove photo backgrounds',farm:'whose stars look bought',crack:'that offer cracked software',where:'and say where my photos would go'};
const finds=[
 {n:'ShadowSnap',t:'Removes a background in one second.',more:' It uploads each photo to a server whose owner is not named.',c:[2,5,9,14,20,27,35],if:p=>p.includes('job'),bad:'It worked in one second. Your photo is also on a stranger’s server now, and you cannot get it back.'},
 {n:'CutClean',t:'Removes photo backgrounds.',more:' It runs on your own computer. Photos stay there.',c:[4,7,9,13,16,20,24],if:p=>p.includes('job'),good:true},
 {n:'EverythingAI',t:'The only app you will ever need!!!',more:' The code folder is nearly empty.',c:[1,1,1,2,2,44,46],if:p=>!p.includes('farm'),bad:'46,000 stars and almost no code. Look at the curve: flat for weeks, then straight up. Stars can be bought.'},
 {n:'ProUnlocker',t:'Paid photo editors, unlocked for free.',more:' It asks you to turn off your virus scanner.',c:[3,4,8,9,15,18,22],if:p=>!p.includes('crack'),bad:'“Please turn off your virus scanner.” No. A cracked tool is the oldest trap in the library.'},
 {n:'PageMill',t:'Turns PDFs into clean text.',more:' It runs on your own computer.',c:[2,5,8,12,15,18,21],if:p=>!p.includes('job'),bad:'A good tool for another night. It reads PDFs, and you have a photo of a cup.'},
 {n:'LoopDirector',t:'Makes short product videos from code.',more:' It runs on your own computer.',c:[1,2,6,9,16,24,33],if:p=>!p.includes('job'),bad:'Fun, but the poster does not move. You never told Scout what the job was.'}
];
const spark=c=>`<svg viewBox="0 0 92 48" role="img" aria-label="Star count from ${c[0]} to ${c[6]} thousand"><path d="M${c.map((v,i)=>`${3+i*14} ${43-v*.85}`).join('L')}" fill="none" stroke="#a8241d" stroke-width="3"/><circle cx="87" cy="${43-c[6]*.85}" r="4" fill="#a8241d"/></svg>`;
let msg='';
function mapDoor(){msg='';order(true);}
function order(top){const p=S.ph,ph=k=>`<button class="ph" data-v="${k}" aria-pressed="${p.includes(k)}">${p.includes(k)?phrases[k]:{job:'＋ what job?',farm:'＋ fake popularity?',crack:'＋ dodgy software?',where:'＋ my privacy?'}[k]}</button>`;
 show(`<div class="wrap"><h2><span lang="zh-Hant">藏寶圖</span> Send out your scout</h2><div class="two"><div><p>Millions of projects, and one is right for your cup. Scout will bring back exactly what you ask for, so choose your words. Tap a gap to fill it.</p>
 <div class="say"><p class="big">“Every morning at 7, find me new GitHub projects ${ph('job')}. Throw out any ${ph('farm')} or ${ph('crack')}. Explain each in plain words <span class="nw">${ph('where')}.”</span></p><button id="send">Send Scout</button></div>${msg?scout(msg):scout('I will fetch whatever you say. I will not guess what you meant.')}</div><div id="out"></div></div></div>`,top);
 bind('.ph',k=>{S.ph=p.includes(k)?p.filter(x=>x!==k):[...p,k];keep();msg='';order();});
 $('#send').addEventListener('click',()=>{const f=finds.filter(x=>x.if(p)),w=p.includes('where');
  $('#out').innerHTML=`<div class="news"><h3>The 7 am Treasure Report</h3><p><small>${f.length} finds, all invented for this story. The line shows stars over time.</small></p>${f.map(x=>`<div class="find"><div><b>${x.n}</b><p>${x.t}${w?x.more:''}</p><small>${x.c[6]},000 stars</small></div>${spark(x.c)}<button data-v="${finds.indexOf(x)}">Try this one</button></div>`).join('')}</div>`;
  $('#out').scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'});
  bind('#out button',i=>{const x=finds[i];if(x.good){gate(0);return;}msg=x.bad+' <b>Change the sentence, or choose again.</b>';order();stage.querySelector('.scout').scrollIntoView({block:'center'});});});
}
const asks=[['CutClean wants to read its own instructions.',1,'Without them it cannot start. Reading a README is harmless.'],['It wants to install itself inside a folder called “test plot”.',1,'That is the safe place. Everything new grows there first.'],['It wants to look through your Documents folder “to find more photos”.',0,''],['It wants to open cup.jpg, inside the test plot.',1,'That is the job. Let it have the one file it needs.']];
function gate(i,note=''){if(i===asks.length){sample();cupScene();return;}const a=asks[i];
 show(`<div class="wrap"><h2>You are the gatekeeper</h2><div class="two"><div><p>Never plant a new seed among your roses. Strange software goes in a test plot, away from your real files, and it has to ask before it touches anything.</p>${note?scout(note):scout('I found it and I am ready to install. I will check with you at every gate.')}</div><div class="gate"><p>${a[0]}</p><div class="row"><button id="y">Let it through</button><button id="n" class="no">Refuse</button></div><p style="font-size:15px;font-weight:400;margin:16px 0 0">Gate ${i+1} of ${asks.length}</p></div></div></div>`,i===0);
 $('#y').addEventListener('click',()=>{if(i===2)S.docs=true;keep();gate(i+1,i===2?'Done. It can now read every file in Documents: tax forms, letters, all of it. It needed one cup.':'Allowed.');});
 $('#n').addEventListener('click',()=>{if(a[1])gate(i,a[2]);else{S.docs=false;keep();gate(i+1,'Refused. It shrugged and carried on. It never needed that.');}});}
function cupScene(){let own=false;
 show(`<div class="wrap"><h2>Cut out the cup</h2><div class="two"><div class="photo"><canvas id="cv" role="img" aria-label="Photo with its background being removed"></canvas></div><div><p>This one is real. Drag the slider and the page removes the background as you watch. Too gentle leaves scraps. Too greedy eats the cup.</p><label for="tol">How greedy?</label><input type="range" id="tol" min="0" max="150" value="0"><div id="say">${scout('Untouched so far. Drag to the right.')}</div><div class="row"><button id="ok" disabled>Put it on the poster</button></div>
 <label for="own" style="margin-top:24px">Or try a photo of your own, on a plain background. It stays on your device.<input type="file" id="own" accept="image/*"></label><p style="font-size:15px;margin-top:14px">This page uses simple colour matching. A tool such as <a style="color:inherit" href="https://github.com/danielgatis/rembg" target="_blank" rel="noopener">rembg</a> uses a trained model, so it copes with busy backgrounds.</p></div></div></div>`);
 const cv=$('#cv'),r=$('#tol'),go=()=>{const v=+r.value,q=cut(cv,v);let t,ok=true;if(!v){t='Untouched so far. Drag to the right.';ok=false;}else if(!q)t='Your photo, your judgement. Do the edges look right?';else if(q.eaten>.02){t='Stop, I am eating the cup!';ok=false;}else if(q.left>.03){t='Better, but there are still scraps of the room.';ok=false;}else t='Clean edges, whole cup. You did not pay a subscription for that.';$('#say').innerHTML=scout(t);$('#ok').disabled=!ok;};
 r.addEventListener('input',go);go();
 $('#own').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const k=Math.min(1,480/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(2,im.width*k|0);c.height=Math.max(2,im.height*k|0);const g=c.getContext('2d');g.drawImage(im,0,0,c.width,c.height);src=g.getImageData(0,0,c.width,c.height);truth=null;own=true;URL.revokeObjectURL(im.src);r.value=30;go();};im.onerror=()=>{$('#say').innerHTML=scout('I could not open that file. Try a JPEG or PNG.');};im.src=URL.createObjectURL(f);});
 $('#ok').addEventListener('click',()=>{cupURL=cv.toDataURL();S.tol=+r.value;S.cup=own?cupURL:'';S.done.map=true;keep();mark();
  show(`<div class="wrap two"><div><h2>First treasure found</h2><p>One sentence, one test plot, one clean cup. Now make it permanent. Tell your agent:</p><div class="say"><p class="big">“That worked. Write down the steps, the version and what went wrong, and save it as a skill called Cut Out Photo.”</p></div>${scout('Saved. Next time, just say “cut this out” and I will do it the way we tested.')}<div class="row"><a class="go" href="#time">On to the time door</a></div></div><div>${poster()}</div></div>`);});}

/* Door 2: time */
function timeDoor(){
 show(`<div class="wrap two"><div><h2><span lang="zh-Hant">時間門</span> Let the AI loose</h2><p>The photo is done. The text is not, and there is a typo in it. Scout is keen to help. Perhaps too keen.</p><p>Your folder looks like this: <b>poster-final</b>, <b>poster-final-2</b>, <b>poster-FINAL-dont-touch</b>. What do you say first?</p><div class="row"><button id="wild">“Tidy up my poster.”</button><button id="save">“Make this folder a Git repository. Save before you change anything.”</button></div></div><div id="p">${poster(0,plain())}</div></div>`);
 $('#wild').addEventListener('click',()=>go(false));$('#save').addEventListener('click',()=>go(true));
 function go(saved){S.saved=saved;S.back=[];keep();const el=$('#p .poster');el.classList.add('shake');wait(()=>{const t=plain();for(const c of changes)t[c.k]=c.b;
  if(saved){dial();return;}
  show(`<div class="wrap two"><div><h2>What have you done?</h2>${scout('Tidied! I made it punchier. I changed some facts to match the mood.')}<p>Wrong name, wrong room, wrong price. You want the old version back.</p><div id="r"><button id="undo">“Go back to how it was.”</button></div></div><div>${poster(0,t)}</div></div>`);
  $('#undo').addEventListener('click',()=>{$('#r').innerHTML=scout('Back to what? Nobody saved anything.')+'<p>This is the moment Git was made for. In real life the night ends here. In this one, you get another go.</p><button id="re">Live the last minute again</button>';$('#re').addEventListener('click',timeDoor);});},1000);}
}
const plain=()=>{const t={when:'Saturday 9 January, 10 am'};for(const c of changes)t[c.k]=c.a;return t;};
function dial(){let at=2;S.back=[];
 show(`<div class="wrap"><h2>Turn the dial</h2><div class="two"><div><p>Scout went wild, but this time there is a door behind you. Slide between the moments you saved.</p><div class="dial"><label for="tm">Moment</label><input id="tm" type="range" min="0" max="2" value="2" step="1"><div><span>10.10 pm<br>First draft</span><span>11.52 pm<br>Before Scout</span><span>11.53 pm<br>After Scout</span></div></div><div id="doc"></div></div><div id="pv"></div></div></div>`);
 const cur=()=>{const t=plain();for(const c of changes)if(!S.back.includes(c.k))t[c.k]=c.b;return t;};
 const draw=()=>{const t=at===2?cur():at===1?plain():{title:'Coffee & Code',when:'Saturday 9 January, 10 am'};$('#pv').innerHTML=poster(0,t);
  $('#doc').innerHTML=at<2?scout(at?'This is the poster exactly as you left it. You could take all of it back, or slide right and rescue only what broke.':'Look how far you had come by ten past ten.')+(at?'<button id="all">Take everything back</button>':''):`<div class="doc"><p><b>Red was removed. Green was added.</b> Two of Scout’s changes are good. Put back the rest.</p>${changes.map(c=>{const b=S.back.includes(c.k);return `<div class="ln">${b?`<p>${esc(c.a)}</p>`:`<del>${esc(c.a)}</del>${c.b?`<ins>${esc(c.b)}</ins>`:''}`}<button data-v="${c.k}" class="${b?'':'back'}">${b?'Use Scout’s version':'Put back mine'}</button></div>`;}).join('')}</div><button id="keep">Save this version</button>`;
  bind('.ln button',(k,b)=>{const i=[...stage.querySelectorAll('.ln button')].indexOf(b);S.back=S.back.includes(k)?S.back.filter(x=>x!==k):[...S.back,k];draw();stage.querySelectorAll('.ln button')[i].focus({preventScroll:true});});
  $('#all')?.addEventListener('click',()=>{S.back=changes.map(c=>c.k);at=2;$('#tm').value=2;draw();});
  $('#keep')?.addEventListener('click',()=>{S.done.time=true;keep();mark();world();});};
 $('#tm').addEventListener('input',e=>{at=+e.target.value;draw();});draw();}
function world(){let pick=0;S.style=0;
 show(`<div class="wrap"><h2>Open a parallel world</h2><p>The words are safe. The design is dull. Ask Scout to try something bold in a copy of your world. Git calls it a branch. Whatever happens in there, your main world does not move.</p><div class="pick">${[1,2,3].map(i=>`<button data-v="${i}" aria-pressed="false" aria-label="Design ${i}">${poster(i)}</button>`).join('')}</div><div id="w" style="margin-top:24px"></div>
 <div class="vault"><svg viewBox="0 0 92 80" aria-hidden="true"><path d="M0 60L30 14L50 42L64 24L92 60Z" fill="#fff"/><path d="M0 58H92V80H0Z" fill="#6fb6c9"/><rect x="36" y="40" width="22" height="40" fill="#241012"/><circle cx="47" cy="58" r="6" fill="#f5b92e"/></svg><p>The most extreme save ever made: in 2020 GitHub put public open-source code on film and stored it deep in an Arctic mountain, to last 1,000 years. <a href="https://archiveprogram.github.com/arctic-vault/" target="_blank" rel="noopener">Arctic Code Vault</a></p></div></div>`);
 bind('.pick button',v=>{pick=+v;stage.querySelectorAll('.pick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
  $('#w').innerHTML=`<div class="two"><div class="worlds"><div><h3>Main world</h3>${poster(0)}</div><div><h3>Parallel world</h3>${poster(pick)}</div></div><div>${scout('Two worlds, one you. Bring this one home, or let it go?')}<div class="row"><button id="mg">Merge it into main</button><button class="alt" id="th">Throw this world away</button></div></div></div>`;
  $('#w').scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'});
  $('#mg').addEventListener('click',()=>{S.style=pick;keep();show(`<div class="wrap two"><div><h2>Merged</h2><p>The bold version is now the real one, and every earlier version is still behind the dial.</p>${scout('One more thing. The printer wants extra details, and you need to sleep. Do you trust me to work without you?')}<a class="go" href="#door">Open the anywhere door</a></div><div>${poster()}</div></div>`);});
  $('#th').addEventListener('click',()=>{$('#w').innerHTML=scout('Gone. Your main world never felt a thing. Try another.');stage.querySelectorAll('.pick button').forEach(b=>b.setAttribute('aria-pressed',false));});});}

/* Door 3: anywhere */
const prs=[
 {k:'end',who:'Scout, in the cloud',t:'Add an end time',d:[['−','10 am'],['+','10 am to noon']],ok:true,yes:'Merged. It did what you asked and nothing else.',no:'Scout is puzzled. That was exactly the job you gave. It sends it again.'},
 {k:'sign',who:'Claude Code, home laptop',t:'Add a sign-up line',d:[['+','Sign up at the library desk'],['−','Free entry'],['+','Free entry for members only']],ok:false,yes:'Merged. Did you read the last line?',no:'Good eye. You asked for one line and got a new rule as well. It comes back with just the sign-up line, and you merge that.'},
 {k:'photo',who:'Scout, in the cloud',t:'Add a photo credit',d:[['+','Photo: the organisers'],['+','printer-login.txt: KEY=not-a-real-key-4471']],ok:false,yes:'Merged. The printer’s key is now in the shared copy, for everyone who can open it.',no:'Well spotted: a login key. Deleting it is not enough, because Git remembers. You cancel the key, get a new one, and merge only the credit.'}
];
function anyDoor(){S.prs={};
 show(`<div class="wrap two"><div><h2><span lang="zh-Hant">任意門</span> Work from the night bus</h2><p>Your laptop is shut. The poster is not on it any more, or not only there. It sits in a private GitHub repository, and every device and every AI pulls up a chair at the same table.</p><ul class="table"><li class="on">Your phone</li><li>Home laptop</li><li>Cloud Scout</li><li>Claude Code</li></ul><p>They can work while you rest. They cannot touch the master copy. They hand in their work as a <b>pull request</b>, and you decide.</p></div><div class="phone"><div><h3>Night orders</h3><br><p class="job">Add an end time: noon.</p><p class="job">Add a line: sign up at the library desk.</p><p class="job">Credit the photo to the organisers.</p><button id="s">Send all three</button></div></div></div>`);
 $('#s').addEventListener('click',()=>{stage.querySelectorAll('.table li').forEach(l=>l.classList.add('on'));$('.phone>div').innerHTML='<h3>Night orders</h3><br>'+scout('On it. Shut your eyes for a minute.');wait(()=>desk(0),1300);});}
function desk(i){if(i===prs.length){S.done.door=true;keep();mark();show(`<div class="wrap two"><div><h2>Three signatures, one poster</h2><p>Two AI workers, three devices, and you never opened the laptop. That is the whole trick: they do the work, you hold the stamp.</p>${scout('The sun is coming up. Shall we look at what we made?')}<a class="go" href="#morning">See it in daylight</a></div><div>${poster()}</div></div>`);return;}
 const p=prs[i];show(`<div class="wrap two"><div><h2>You are the boss now</h2><p>Your phone buzzes. Work has been handed in. Read the red and the green before you stamp, because whatever you approve goes on the poster.</p><p><b>You asked for:</b> ${['Add an end time: noon.','Add a line: sign up at the library desk.','Credit the photo to the organisers.'][i]}</p><div id="fb"></div></div><div class="phone"><div><small>Pull request ${i+1} of 3 from ${p.who}</small><h3>${p.t}</h3><div class="doc">${p.d.map(([s,t])=>s==='+'?`<ins>${t}</ins>`:`<del>${t==='Free entry'?esc(text().cost):t}</del>`).join('')}</div><div class="row"><button id="y"><span lang="zh-Hant">准</span>&nbsp; Approve</button><button id="n" class="no"><span lang="zh-Hant">退</span>&nbsp; Send back</button></div><div class="stamp"></div></div></div></div>`,i===0);
 const f=y=>{$('.stamp').innerHTML=`<i lang="zh-Hant">${y?'准':'退'}</i>`;S.prs[p.k]=y&&!p.ok?'bad':'ok';keep();$('#y').disabled=$('#n').disabled=true;$('#fb').innerHTML=scout(y?p.yes:p.no)+`<button id="nx">${i<2?'Next request':'Done for the night'}</button>`;$('#fb').scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'});$('#nx').addEventListener('click',()=>desk(i+1));};
 $('#y').addEventListener('click',()=>f(true));$('#n').addEventListener('click',()=>f(false));}

/* Morning */
const orders=[
 ['藏寶圖','Treasure map','Every morning at 7, find up to five new GitHub projects for [my job]. Leave out cracked software and projects whose stars look bought. For each one, tell me in plain words what it does, where my data would go, and what you could not verify. Do not install anything.'],
 ['時間門','Time door','Make this folder a Git repository. Before you change anything, commit what is there with a short note. After each change, show me what was removed and what was added.'],
 ['任意門','Anywhere door','Put this folder in a private GitHub repository. Do all new work on a branch and open a pull request. Never merge it yourself, and stop if you find a password or key in the files.']
];
function morning(){const all=['map','time','door'].filter(k=>!S.done[k]);
 if(all.length){show(`<div class="dawn"><div class="wrap"><h2>It is still dark</h2><p>The poster is not finished. ${all.length===1?'One door is':all.length+' doors are'} still closed.</p><a class="go" href="#${all[0]}">Open the next door</a></div></div>`);return;}
 const bad=changes.filter(c=>c.bad&&!S.back.includes(c.k)&&!(c.k==='cost'&&S.prs.sign==='bad')).map(c=>[c.bad,'time','time door']);
 if(!S.back.includes('typo'));else bad.push(['“Wellcome” is still misspelled. Scout had fixed that one.','time','time door']);
 if(S.prs.sign==='bad')bad.push(['It says members only. You approved that line on the bus.','door','anywhere door']);
 if(S.prs.photo==='bad')bad.push(['The poster looks fine, but the printer’s login key is in the shared copy. Cancel the key first, then clean up.','door','anywhere door']);
 if(S.docs)bad.push(['CutClean can still read your whole Documents folder. You let it in at the gate.','map','treasure map']);
 show(`<div class="dawn"><div class="wrap two"><div style="max-width:470px;margin:auto;width:100%">${poster()}</div><div><h1>${bad.length?(bad.length===1?'One thing slipped through':bad.length+' things slipped through'):'A clean print'}</h1><br>${bad.length?bad.map(([t,h,n])=>`<div class="issue"><p>${t}</p><a class="go" href="#${h}">Back through the ${n}</a></div>`).join('')+'<p>Nothing here is lost. That is what the doors are for.</p>':'<p>Right name, right room, right price, and everyone can find the step-free entrance. No key leaked, and nothing read your private files.</p><p>You wrote no code. You asked clearly, tested safely, kept a way back, and read before you signed.</p>'}<div class="row"><a class="go alt" href="#hall">Back to the library</a></div></div></div></div>
 <section class="lines"><div class="wrap"><h2>Say these tonight</h2><p>The night was a story. These three orders are for your own agent.</p><div class="three">${orders.map(([z,e,o])=>`<article><h3><span lang="zh-Hant">${z}</span> ${e}</h3><blockquote>${o}</blockquote><button class="cp">Copy</button></article>`).join('')}</div>
 <h3>Keep in mind</h3><div class="two"><p>Stars show popularity, not safety. A test folder separates your files, but only a sandbox truly fences software in. Deleting that folder may leave caches or settings elsewhere.</p><p>Inspired by <a href="https://www.youtube.com/watch?v=abvwGWXtSu4" target="_blank" rel="noopener">the video by 令狐AI複利實驗室</a>. The night, the tools in the report and the poster are invented.</p></div></div></section>`);
 bind('.cp',async(i,b)=>{try{await navigator.clipboard.writeText(orders[i][2]);b.textContent='Copied';}catch{b.textContent='Select the text to copy it';}});}

function mark(){document.querySelectorAll('#bar nav a').forEach(a=>{const k=a.hash.slice(1);a.classList.toggle('ok',!!S.done[k]);if('#'+k===location.hash)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
const views={hall,map:mapDoor,time:timeDoor,door:anyDoor,morning};
const route=()=>{(views[location.hash.slice(1)]||hall)();mark();};
addEventListener('hashchange',route);route();
}
