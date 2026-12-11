(()=>{
const A=(document.currentScript.src||'').replace(/[^/]*$/,'')+'a/';
const $=s=>document.querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)],D=document.documentElement,R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],MO=()=>innerWidth<=900,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ── 커서 ── */
const COL=['#ffffff','#dcff5c','#8df2b4','#b9c6ff','#ffd34d'],layer=$('#oz-cur')||(()=>{const d=document.createElement('div');d.id='oz-cur';d.setAttribute('aria-hidden','true');document.body.append(d);return d})(),CU=new Set();
const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function Cur(label,o={}){const e=document.createElement('div');e.className='cu'+(o.os?' os':'');e.style.setProperty('--c',o.c||pick(COL));e.innerHTML='<svg viewBox="0 0 15 19"><path d="M1 1v14.2l3.7-3.3 2.4 5.6 2.5-1.1-2.4-5.5h5.1z"/></svg><span></span>';layer.appendChild(e);const sp=e.lastChild;
 const c={e,x:o.x||0,y:o.y||0,s:o.s||(o.os?1:R(.86,1.14)),r:0,a:0,ta:1,tw:null,dead:0,label(t){sp.textContent=t},
  to(x,y,d){return new Promise(ok=>{if(c.dead)return ok();if(c.tw)c.tw.ok();const dx=x-c.x,dy=y-c.y,L=Math.hypot(dx,dy),b=R(-.2,.2);c.tw={x0:c.x,y0:c.y,x,y,cx:c.x+dx*.5-dy*b,cy:c.y+dy*.5+dx*b,t0:performance.now(),d:d||Math.min(620,170+L*.62),ok}})},
  at(x,y){c.x=x;c.y=y},bye(){if(c.dead)return;c.dead=1;c.ta=0;c.tw&&c.tw.ok();setTimeout(()=>{e.remove();CU.delete(c)},520)},
  fling(x,y){if(c.dead)return;c.dead=1;const dx=c.x-x,dy=c.y-y,l=Math.hypot(dx,dy)+1,p=R(900,1500);c.v=[dx/l*p,dy/l*p-260];c.vr=R(-420,420);c.tw&&c.tw.ok();c.tw=null;setTimeout(()=>c.ta=0,260);setTimeout(()=>{e.remove();CU.delete(c)},900)}};
 c.label(label);CU.add(c);return c}
let lt=performance.now();(function tick(n){const dt=Math.min(.05,(n-lt)/1000);lt=n;for(const c of CU){if(c.tw){const w=c.tw,t=Math.min(1,(n-w.t0)/w.d),k=io(t),i=1-k;c.x=i*i*w.x0+2*i*k*w.cx+k*k*w.x;c.y=i*i*w.y0+2*i*k*w.cy+k*k*w.y;if(t>=1){c.tw=null;w.ok()}}else if(c.v){c.x+=c.v[0]*dt;c.y+=c.v[1]*dt;c.v[1]+=2600*dt;c.r+=c.vr*dt}
  c.a+=(c.ta-c.a)*Math.min(1,dt*8);c.e.style.transform=`translate(${c.x}px,${c.y}px) scale(${c.s}) rotate(${c.r}deg)`;c.e.style.opacity=c.a;}requestAnimationFrame(tick)})(lt);
const box=e=>{const r=e.getBoundingClientRect();return{l:r.left+scrollX,t:r.top+scrollY,r:r.right+scrollX,b:r.bottom+scrollY,w:r.width,h:r.height}};
let RUN=0;const sleep=ms=>new Promise(r=>setTimeout(r,ms)),edge=()=>{const W=innerWidth,H=innerHeight,s=scrollY;return pick([[R(0,W),s-30],[R(0,W),s+H+30],[-60,s+R(0,H)],[W+20,s+R(0,H)]])};
const cur=(l,o={})=>{const[x,y]=o.from||edge();return Cur(l,{x,y,...o})};

/* ── 글자 치기: 글은 처음부터 진짜 글자로 들어 있고(검색용), 보이는 것만 차례로 ── */
$$('.ty').forEach(t=>{const w=document.createTreeWalker(t,4),n=[];while(w.nextNode())n.push(w.currentNode);t.setAttribute('aria-label',t.textContent);t.classList.add('tz');n.forEach(x=>{const f=document.createDocumentFragment();x.nodeValue.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.append(' ');return}const ww=document.createElement('span');ww.style.whiteSpace='nowrap';ww.setAttribute('aria-hidden','true');[...p].forEach(ch=>{const c=document.createElement('span');c.className='zc';c.textContent=ch;ww.append(c)});f.append(ww)});x.replaceWith(f)})});
const show=e=>$$('.zc',e).forEach(c=>c.classList.add('o'));
async function typ(chars,label,sp,run,from,dm){const c=cur(label,from?{from}:{}),b0=box(chars[0]);const put=b=>[b.r+1,b.t+b.h*.62];await c.to(b0.l,b0.t+b0.h*.62,dm);for(const ch of chars){if(run!==RUN)break;ch.classList.add('o');const[x,y]=put(box(ch));c.at(x,y);await sleep(sp*R(.9,1.1))}return c}
async function wipe(h,label,run,c){const b=box(h);c=c||cur(label);await c.to(b.l,b.b-b.h*.2);const hz=$$('.zc',h).map(e=>{const q=box(e);return[e,q.l+q.w*.5]});const t0=performance.now(),d=Math.min(420,150+b.w*.45);while(run===RUN){const k=Math.min(1,(performance.now()-t0)/d);h.style.setProperty('--s',k);for(const q of hz)if(q[1]<b.l+b.w*k+2)q[0].classList.add('dk');c.at(b.l+b.w*k,b.b-b.h*.2);if(k>=1)break;await sleep(14)}return c}
const segs=(chars,n)=>{const o=[];for(let i=0;i<chars.length;i+=n)o.push(chars.slice(i,i+n));return o};

/* ── 편집 화면 ── */
/* 아래쪽 영상은 가까이 왔을 때 받아서 틀고, 멀어지면 멈춰요 */
$$('video[data-near]').forEach(v=>{v.muted=true;new IntersectionObserver(e=>{if(e[e.length-1].isIntersecting){const p=v.play();p&&p.catch(()=>{})}else v.pause()},{rootMargin:'500px 0px'}).observe(v)});
/* 자막 그림: 휴대폰은 작은 판, 첫 번째 것만 먼저 받고 나머지는 화면이 뜬 뒤에 */
const CP=innerWidth<=760?'capm':'cap',LATE=[];addEventListener('load',()=>setTimeout(()=>LATE.forEach(f=>f()),1500));
const SET=[{k:'hero',n:1,name:'전대 로고',raw:'바람 삼인방',fx:'팝 인 + 흔들림',sf:'쿵',pos:'50% 50%',pop:1},{k:'stick',n:1,at:1,name:'크롬 스티커',raw:'',fx:'하나씩 붙이기',sf:'가벼운 클릭음',pos:'50% 50%'},{k:'neon',n:1,name:'네온 간판',raw:'심야 다방',fx:'천천히 확대',sf:'카세트 딸깍',rp:[22,50],pos:'50% 50%',fade:1},{k:'head',n:1,at:1,name:'뉴스 제목',raw:'셋이서 오십 년째',fx:'슬라이드 인',sf:'속보음',rp:[42,87],pos:'50% 50%'}];
/* 스티커·뉴스 제목: 그림을 넘기지 않고 조각을 하나씩 움직여요 (플러그인 공식 그대로, 화면 속도만큼 부드럽게) */
const PK=/*조각*/{"S":{"s":[838,346],"p":[[2,2,154,140.58,920.2,394.75],[160,2,162.17,166.83,806.47,471.78],[327,2,143.5,123.08,548.24,494.11],[475,2,120.75,123.08,328.79,496.48],[600,2,149.33,150.5,44.04,369.28],[754,2,81.08,74.08,72.88,280.09],[2,173,95.67,99.75,66,115.57],[102,173,162.17,155.17,270.68,6.02],[269,173,70.58,71.75,475.88,49.85],[344,173,117.25,119,742.66,23.98],[466,173,134.75,116.67,934.88,116],[605,173,165.67,170.33,921.3,265.97]],"m":[[1003.62,464.75,0.0489,0.4167],[887.55,551.7,0.8125,0.6636],[621.74,550.11,0.4219,0.7192],[387.12,550.15,0.8446,0.2836],[116.37,439.86,0.8038,0.957],[115.46,313.34,0.173,0.1795],[113.83,161.65,0.6737,0.6494],[342.43,80.1,0.8836,0.331],[510.3,79.02,0.8351,0.008],[799.24,78.23,0.8871,0.9741],[1003.71,169.67,0.3857,0.1499],[1004.13,347.64,0.8156,0.2697]]},"H":{"s":[672,278],"p":[[2,2,237.42,58.33,29.17,21.58],[244,2,106.17,104.42,28,501.08],[2,111,666.75,110.83,119.58,498.75],[2,226,580.42,48.42,147,525]],"m":{"x":122.57,"y":510.3,"w":637.91,"h":80.64,"bd":82.25,"x0":40.32,"sk":12.9,"z":1.08}}}/*끝*/,e3=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3),e5=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),5);
const bit=(g,m,A,i,x,y)=>{const p=A.p[i],k=m.naturalWidth/A.s[0];g.drawImage(m,p[0]*k,p[1]*k,p[2]*k,p[3]*k,x===undefined?p[4]:x,y===undefined?p[5]:y,p[2],p[3])};
const wpe=(g,x,y,w,h,p,f)=>{if(p<=0)return;g.save();g.beginPath();g.rect(x,y,w*p,h);g.clip();f();g.restore()};
const DR={stick(g,m,t){const A=PK.S,z0=1120/1920;A.m.forEach(([x,y,q,u],i)=>{const v=Math.min(1,(t-.05-i*.06)/.5);if(v<=0)return;const z=v<1?1+.35*Math.sin(v*3.14159)-Math.pow(1-v,2):1,a=(q-.5)*.7,p=A.p[i];g.save();g.translate(x+Math.sin(t*(.7+q*.5)+i)*16*z0,y+Math.cos(t*(.8+u*.5)+i*2)*20*z0);g.scale(z,z);g.rotate(a+Math.sin(t*.9+i)*.12);g.scale(.86+.14*Math.cos(t*1.4+i),1);g.rotate(-a);bit(g,m,A,i,p[4]-x,p[5]-y);g.restore()})},
 head(g,m,t){const A=PK.H,{x,y,w,h,bd,x0,sk}=A.m,c=A.p[0],b=e5((t-.05)/.4),bar=7*A.m.z*1120/1920;wpe(g,c[4]-6,c[5]-6,c[2]+30,c[3]+12,e5((t-.1)/.4),()=>bit(g,m,A,0));
  if(t>.05){const cx=x0+bd/2;g.save();g.translate(cx,0);g.scale(Math.max(.01,b),1);g.translate(-cx,0);bit(g,m,A,1);g.restore()}
  wpe(g,x-1,y-18,w+sk+35,h+36,e5((t-.22)/.45),()=>{bit(g,m,A,2);g.beginPath();g.moveTo(x,y);g.lineTo(x+w+sk,y);g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.closePath();g.clip();g.fillStyle='#16e0c0';g.fillRect(x,y+h-bar,(w+sk)*e3((t-.5)/1.2)*.32,bar);bit(g,m,A,3,undefined,A.p[3][5]+(1-e5((t-.33)/.45))*h*.9)})}};
SET.forEach((s,i)=>{if(s.at){s.a=new Image();LATE.push(()=>{s.a.src=`${A}${CP}/${s.k}_a.webp`;s.a.decode&&s.a.decode().catch(()=>{})})}s.f=Array.from({length:s.n},(_,f)=>{const m=new Image();const go=()=>{m.src=`${A}${CP}/${s.k}_${String(f).padStart(2,'0')}.webp`};f===s.n-1?go():LATE.push(go);return m});const p=new Image();p.src=`${A}c${i}.jpg`;p.decode&&p.decode().catch(()=>{});
 const b=document.createElement('button');b.className='zcd';b.type='button';b.setAttribute('aria-label',s.name+' 넣기');b.innerHTML=`<span class="zt" style="background-image:linear-gradient(#0003,#0003),url(${A}c${i}.jpg)"><img src="${A}${CP}/${s.k}_${String(s.n-1).padStart(2,'0')}.webp" alt=""></span><span class="zn"><span>${s.name}</span><b>넣기</b></span>`;$('#oz-cards').append(b);s.card=b;b.addEventListener('pointerenter',()=>b.classList.add('h'));b.addEventListener('pointerleave',()=>b.classList.remove('h'));b.addEventListener('click',e=>{user=1;hit(i,e.clientX?[e.pageX,e.pageY]:null)});
 const c=document.createElement('div');c.className='zcl';c.style.left=i*25+'%';c.style.backgroundImage=`url(${A}c${i}.jpg)`;$('#oz-L2').append(c);s.clip=c});
for(let i=0;i<12;i++){const s=document.createElement('s');s.style.left=i/12*100+'%';s.textContent='00:'+String(i).padStart(2,'0');$('#oz-ruler').append(s)}
const cap=$('#oz-cap').getContext('2d'),ph=$('#oz-ph'),cam=$('#oz-cam'),raw=$('#oz-raw'),head=$('#oz-head'),cnt=$('#oz-cnt'),lanes=[0,1,2,3].map(i=>$('#oz-L'+i));
let clicks=0,user=0,done=new Set(),vis=0,now=0,play=null,manual=1;const add=n=>{clicks+=n||1;if(manual)cnt.querySelector('b').textContent=clicks};
const setHead=p=>{head.style.left=`calc(${MO()?44:56}px + (100% - ${MO()?52:68}px)*${p})`;};
const scene=(i,r)=>{now=i;const s=SET[i];ph.src=`${A}c${i}.jpg`;ph.style.objectPosition=s.pos;SET.forEach((q,j)=>q.clip.classList.toggle('on',j===i));raw.style.cssText=s.rp?`left:${s.rp[0]}%;top:${s.rp[1]}%;white-space:nowrap`:'';raw.className='raw q';raw.firstChild.textContent=s.raw;raw.style.display=r&&s.raw?'':'none';cap.clearRect(0,0,1120,630);cam.getAnimations().forEach(a=>a.cancel())};
const back=t=>{const p=t-1;return 1+2.4*p*p*p+1.4*p*p};
function anim(i,hard){const s=SET[i],t0=performance.now(),id=play={};const step=n=>{if(play!==id)return;if(!inV)return requestAnimationFrame(step);const t=(n-t0)/1000,f=Math.min(s.n-1,Math.max(0,t*(s.r||24)|0));cap.clearRect(0,0,1120,630);cap.save();if(s.pop){const k=Math.min(1,t/.38),z=k<1?.25+.75*back(k):1+Math.sin(t*5)*.006;cap.globalAlpha=Math.min(1,k*3);cap.translate(560,315);cap.scale(z,z);cap.translate(-560,-315)}if(s.fade)cap.globalAlpha=io(Math.min(1,t/.7));if(s.at&&s.a.naturalWidth)DR[s.k](cap,s.a,RM?2.4:t);else if(s.f[f].complete&&s.f[f].naturalWidth)cap.drawImage(s.f[f],0,0,1120,630);cap.restore();requestAnimationFrame(step)};requestAnimationFrame(step);
 const K={0:[{transform:'scale(1.34) translate(1%,3%)'},{transform:'scale(1.08) translate(-1.4%,-1.6%)',offset:.1},{transform:'scale(1.13) translate(1.1%,1.2%)',offset:.17},{transform:'scale(1.1) translate(-.5%,-.6%)',offset:.24},{transform:'scale(1.1)',offset:.31},{transform:'scale(1.17)'}],1:[{transform:'scale(1)'},{transform:'scale(1.16)',offset:.1},{transform:'scale(1.09)',offset:.2},{transform:'scale(1.13)'}],2:[{transform:'scale(1)'},{transform:'scale(1.14)'}],3:[{transform:'scale(1.12) translateX(2%)'},{transform:'scale(1.06) translateX(0)',offset:.2},{transform:'scale(1.1)'}]}[i];if(!RM)cam.animate(K,{duration:i===2?5200:4200,easing:i===2?'linear':'cubic-bezier(.2,.8,.3,1)',fill:'both'})}
const wav='<svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 10'+Array.from({length:50},(_,i)=>`V${10-9*Math.abs(Math.sin(i*1.7))*Math.exp(-i/22)}h1V${10+9*Math.abs(Math.sin(i*1.7))*Math.exp(-i/22)}h1`).join('')+'" fill="none" stroke="#08160d"/></svg>';
function bars(i){if(done.has(i))return;done.add(i);const s=SET[i],mk=(l,t,c,a,w,d)=>{const b=document.createElement('div');b.className='zb '+c;b.textContent=t;if(c==='s')b.innerHTML+=wav;b.style.cssText=`left:calc(${i*25+a}%);width:calc(${w}% - 2px);animation-delay:${d}ms`;lanes[l].append(b)};mk(0,s.name,'',0,25,0);mk(1,s.fx,'m',0,25,60);mk(3,s.sf,'s',0,15,120)}
function ripple(x,y){for(let i=0;i<2;i++)setTimeout(()=>{const r=document.createElement('div');r.className='rip';r.style.cssText=`left:${x}px;top:${y}px`;layer.append(r);setTimeout(()=>r.remove(),650)},i*90)}
const crew=new Set();
function hit(i,p){const s=SET[i],b=box(s.card.querySelector('.zn b'));p=p||[b.l+b.w*.6,b.t+b.h*.6];ripple(...p);s.card.classList.add('p');setTimeout(()=>s.card.classList.remove('p'),130);
 if(manual){manual=0;[...crew].forEach(c=>c.fling(...p));crew.clear();$$('.kf').forEach(k=>{k.style.transitionDelay=R(0,120)+'ms';k.classList.add('bye');setTimeout(()=>k.remove(),460)});$$('.zb.x').forEach(x=>x.remove());$('#oz-fonts').classList.add('no');cnt.className='cnt ok';}
 scene(i,0);bars(i);cnt.innerHTML='<em>오쓸모션</em>클릭 <b>'+done.size+'</b>번';setHead(i*.25+.03);anim(i);started=performance.now()}
let started=0;

/* ── 손으로 하는 편집: 커서들이 하나씩 찍고 옮기고 지워요 ── */
async function worker(kind,run){let n=0;const L={kf:()=>'키프레임 '+String(++KF).padStart(2,'0'),mv:()=>'자막 위치',ft:()=>'글꼴 고르기',sf:()=>'효과음 찾기'},c=cur(kind==='kf'?'키프레임':L[kind]());crew.add(c);const go=()=>run===RUN&&manual;
 if(kind==='kf'){const mine=[];while(go()){const ln=pick([lanes[0],lanes[1],lanes[1]]),b=box(ln),f=R(.01,.98),x=b.l+b.w*f,y=b.t+b.h/2;await c.to(x,y,R(200,430));if(!go())break;if(mine.length>5&&Math.random()<.3){const k=mine.splice(R(0,mine.length)|0,1)[0],q=box(k);await c.to(q.l+4,q.t+4,260);if(!go())break;k.classList.add('sel');await sleep(130);k.classList.add('bye');setTimeout(()=>k.remove(),300);add(2);continue}
   const k=document.createElement('i');k.className='kf';k.style.left=f*100+'%';ln.append(k);mine.push(k);add();await sleep(R(150,320))}}
 if(kind==='mv'){let px=0,py=0,sz=1;raw.classList.remove('q');while(go()){const b=box(raw),rs=Math.random()<.35;await c.to(rs?b.r:b.l+b.w*.5,rs?b.b:b.t+b.h*.55,260);if(!go())break;add();const m=box($('#oz-mon')),x0=px,y0=py,s0=sz,tx=R(-.24,.24)*m.w,ty=R(-.3,.34)*m.h,ts=R(.8,1.7),t0=performance.now(),d=R(380,640);while(go()){const k=Math.min(1,(performance.now()-t0)/d),e=io(k);if(rs)sz=s0+(ts-s0)*e;else{px=x0+(tx-x0)*e;py=y0+(ty-y0)*e}raw.style.transform=`translate(-50%,-50%) translate(${px}px,${py}px) scale(${sz})`;const q=box(raw);c.at(rs?q.r:q.l+q.w*.5,rs?q.b:q.t+q.h*.55);if(k>=1)break;await sleep(14)}await sleep(R(80,240))}}
 if(kind==='ft'){const u=$$('#oz-fonts u'),F=['"Apple SD Gothic Neo","Malgun Gothic",sans-serif','"Nanum Myeongjo",AppleMyungjo,serif','Gulim,"Apple SD Gothic Neo",sans-serif','GungSeo,Gungsuh,cursive','AppleMyungjo,Batang,serif'];$('#oz-fonts').classList.remove('no');while(go()){const i=R(0,5)|0,b=box(u[i]);await c.to(b.l+b.w*.6,b.t+b.h*.6,R(200,360));if(!go())break;u.forEach((e,j)=>e.classList.toggle('on',i===j));raw.style.fontFamily=F[i];add();await sleep(R(160,420))}}
 if(kind==='sf'){const N=['whoosh_01.wav','whoosh_02.wav','whoosh_최종.wav','whoosh_진짜최종.wav','쿵_03.wav'];let last;while(go()){const b=box(lanes[3]),f=R(0,.78);await c.to(b.l+b.w*f+12,b.t+b.h/2,R(260,480));if(!go())break;if(last)last.remove();last=document.createElement('div');last.className='zb x';last.textContent=N[n++%5];last.style.cssText=`left:${f*100}%;width:17%`;lanes[3].append(last);add(2);await sleep(R(260,520))}}
 }
let KF=0,OS=null;
/* 편집 화면만 비우고 다시: 커서들이 손으로 → 오쓸모션 한 번 */
async function again(run){$$('.kf,.zb').forEach(e=>e.remove());done.clear();clicks=KF=0;manual=1;user=0;play=null;cnt.className='cnt';cnt.innerHTML='<em>직접 편집</em>클릭 <b>0</b>번';scene(0,1);setHead(.03);crewOn(run);await sleep(MO()?3300:3700);if(run===RUN&&manual)tour(run)}
const crewOn=run=>{const N=MO()?['kf','mv','ft','kf','sf']:['mv','kf','ft','kf','sf','kf','kf'];N.forEach((k,i)=>setTimeout(()=>run===RUN&&manual&&worker(k,run),i*110))};
async function boot(){const run=++RUN;[...CU].forEach(c=>c.bye());crew.clear();$$('.hero .zc').forEach(c=>c.classList.remove('o'));$$('.hero .hl').forEach(h=>{$$('.zc',h).forEach(c=>c.classList.remove('dk'));h.style.setProperty('--s',0)});$$('.hero-btns .ob-b').forEach(b=>b.style.setProperty('--o',0));const ed=$('#oz-ed');ed.style.setProperty('--x',0);ed.style.setProperty('--y',0);$$('.kf,.zb').forEach(e=>e.remove());done.clear();clicks=KF=0;manual=1;user=0;play=null;vis=0;cnt.className='cnt';cnt.innerHTML='<em>직접 편집</em>클릭 <b>0</b>번';$('#oz-fonts').classList.add('no');scene(0,1);setHead(.03);
 try{await Promise.race([document.fonts.ready,sleep(1200)])}catch(e){}
 if(RM){show(document);$$('.hl').forEach(h=>{$$('.zc',h).forEach(c=>c.classList.add('dk'));h.style.setProperty('--s',1)});$$('.hero-btns .ob-b').forEach(b=>b.style.setProperty('--o',1));ed.style.setProperty('--x',1);ed.style.setProperty('--y',1);hit(0);return}
 await sleep(260);const T=$$('.hero h1 .ty').map(e=>$$('.zc',e)),lab=['제목 01','제목 02','제목 03','제목 04','제목 05','제목 06'];let li=0;
 const s=[T[0].slice(0,4),T[0].slice(4,6),T[0].slice(6),T[1].slice(0,3),T[1].slice(3)];
 const hs=Promise.all(s.map(async(q,i)=>{await sleep(i*70);const c=await typ(q,lab[li++],62,run);return c}));
 const edg=(async()=>{await sleep(520);const b=box(ed),c=cur('편집 화면');await c.to(b.l,b.t);const t0=performance.now();while(run===RUN){const k=Math.min(1,(performance.now()-t0)/560),e=io(k);ed.style.setProperty('--x',e);ed.style.setProperty('--y',e);c.at(b.l+b.w*e,b.t+b.h*e);if(k>=1)break;await sleep(14)}return c})();
 const cs=await hs;if(run!==RUN)return;const hc=cs.pop();cs.forEach((c,i)=>setTimeout(()=>c.bye(),i*60));wipe($('.hero h1 .hl'),'형광펜',run,hc).then(c=>setTimeout(()=>c.bye(),260));
 const sc=$$('.hero .desc .zc');segs(sc,Math.ceil(sc.length/3)).forEach(async(q,i)=>{await sleep(i*80);(await typ(q,'설명 0'+(i+1),34,run)).bye()});
 $$('.hero-btns .ob-b').forEach(async(b,i)=>{await sleep(180+i*130);const r=box(b),c=cur('버튼 0'+(i+1));await c.to(r.l,r.b-8);const t0=performance.now();while(run===RUN){const k=Math.min(1,(performance.now()-t0)/330);b.style.setProperty('--o',io(k));c.at(r.l+r.w*io(k),r.b-8);if(k>=1)break;await sleep(14)}c.bye()});
 (await edg).bye();if(run!==RUN)return;
 crewOn(run);await sleep(MO()?3300:3700);if(run!==RUN)return;tour(run)}

/* ── 오쓸모션 커서: 한 번에 하나씩 ── */
async function tour(run){const ok=()=>run===RUN&&!user;if(!ok())return;const c=OS=cur('오쓸모션',{os:1,from:[scrollX+innerWidth+20,box($('#oz-ed')).t+60]});const click=async i=>{const s=SET[i],b=box(s.card.querySelector('.zn b'));await c.to(b.l+b.w*.55,b.t+b.h*.55,i?520:900);if(!ok())return 0;s.card.classList.add('h');await sleep(i?240:420);if(!ok())return 0;c.e.firstChild.animate([{scale:1},{scale:.8},{scale:1}],{duration:190});hit(i,[c.x,c.y]);setTimeout(()=>s.card.classList.remove('h'),420);return 1};
 if(await click(0)){await sleep(2500);for(let i=1;i<4&&ok();i++){scene(i,1);setHead(i*.25+.03);play=null;await sleep(620);if(!ok()||!await click(i))break;await sleep(i===2?2700:2300)}}
 SET.forEach(s=>s.card.classList.remove('h'));if(run!==RUN)return;c.bye();
 /* 다 되면 처음부터 이어서 재생 */
 let i=0,n=0;while(run===RUN){while(run===RUN&&performance.now()-started<3400)await sleep(120);if(run!==RUN)break;if(user){await sleep(1600);if(performance.now()-started<5000)continue;user=0}const list=SET.map((_,j)=>j).filter(j=>done.has(j));if(!list.length){await sleep(300);continue}i=list[(list.indexOf(now)+1)%list.length];scene(i,0);anim(i);started=performance.now()}}
(function ph2(){if(!manual&&done.size){const k=Math.min(.97,(performance.now()-started)/3400);if(started)setHead(now*.25+.25*k)}requestAnimationFrame(ph2)})();

/* ── 아래로 내리면: 커서들이 글을 나눠 써요 ── */
let inV=0;new IntersectionObserver(e=>{inV=e[0].isIntersecting;D.classList.toggle('oz-hero',inV)}).observe($('#oz-ed'));
let no=0;const name=()=>{const k=no++%9;return k<6?'자막 '+String(100+no*7%545).padStart(3,'0'):k<8?'모션 '+String(10+no*5%127).padStart(3,'0'):'효과음 '+String(10+no*3%149).padStart(3,'0')};
const ioB=new IntersectionObserver(es=>es.forEach(async e=>{if(!e.isIntersecting)return;const t=e.target;ioB.unobserve(t);const hh=t.closest('.hl');if(t.dataset.f)return;if(RM||e.boundingClientRect.bottom<innerHeight*(MO()?.2:.1)){t.dataset.f=1;show(t);t.closest('.ab-f>span')?.classList.add('dn');if(hh){hh.style.setProperty('--s',1);$$('.zc',hh).forEach(c=>c.classList.add('dk'))}return}const ch=$$('.zc',t),big=t.closest('h2'),cp=t.closest('.ab-f>span');
 if(cp&&MO()){/* 휴대폰: 커서 하나가 한 줄을 훑으며 씀 */const row=[...cp.parentNode.children].filter(x=>x.offsetTop===cp.offsetTop);if(row[0]!==cp)return;const c=cur(name());for(const x of row){const b=box(x);await c.to(b.l+b.w*.8,b.t+b.h*.7,x===cp?240:110);x.classList.add('dn');show(x)}c.bye();return}
 if(cp){await sleep([...cp.parentNode.children].indexOf(cp)*95);const c=cur(name()),b=box(cp);await c.to(b.l,b.t+b.h/2);cp.classList.add('dn');c.to(b.r,b.t+b.h/2,300);await sleep(150);for(const x of ch){x.classList.add('o');await sleep(34)}await sleep(R(60,260));c.bye();return}
 const q=segs(ch,big?6:Math.max(8,Math.ceil(ch.length/(MO()?2:3))));const h=t.closest('.hl');const r=RUN;await Promise.all(q.map(async(s,i)=>{await sleep(i*(MO()?50:120));const c=await typ(s,name(),MO()?(big?34:16):big?58:40,RUN,0,MO()?210:undefined);if(h&&i===q.length-1){(await wipe(h,0,RUN,c)).bye()}else{c.bye()}}));show(t);if(h)h.style.setProperty('--s',1)}),MO()?{rootMargin:'0px 0px -2% 0px',threshold:.05}:{rootMargin:'0px 0px -12% 0px',threshold:.2});
const arm=r=>$$('.ty',r||$('#os-landing')).filter(t=>!t.closest('.hero')).forEach(t=>{const cp=t.closest('.ab-f>span');cp&&cp.classList.toggle('dn',RM);$$('.zc',t).forEach(c=>c.classList.remove('o'));const h=t.closest('.hl');if(h){$$('.zc',h).forEach(c=>c.classList.toggle('dk',RM));h.style.setProperty('--s',RM?1:0)};ioB.unobserve(t);ioB.observe(t)});

if($('#oz-re'))$('#oz-re').onclick=()=>{scrollTo({top:box($('#top')).t-64,behavior:'smooth'});setTimeout(()=>{boot();arm()},600)};
let iw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==iw){iw=innerWidth;CU.forEach(c=>c!==OS&&!crew.has(c)&&c.bye())}});
/* 커서 판 높이 = 페이지 높이 */
const fitL=()=>layer.style.height=document.body.scrollHeight+'px';new ResizeObserver(fitL).observe($('#os-landing'));fitL();
/* 첫 화면이 올라오면 시작 */
arm();let booted=0;new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!booted){booted=1;o.disconnect();$('.hero').classList.add('oz-in');boot()}},{rootMargin:'0px 0px -42% 0px'}).observe($('.hero'));

window.__oz={Cur,cur,box,ripple,sleep,R,pick,MO,RM};addEventListener('load',()=>D.classList.add('oz-rdy'));
/* 한 번 만든 장면은 그대로 둠: 다시 올라와도 지우고 새로 만들지 않음 */
/* 빨리 내려서 건너뛴 글자는 바로 다 쓴 상태로 (올라왔을 때 갑자기 써지지 않게) */
const full=t=>{if(t.dataset.f)return;t.dataset.f=1;ioB.unobserve(t);show(t);const p=t.closest('.ab-f>span');p&&p.classList.add('dn');const h=t.closest('.hl');if(h){h.style.setProperty('--s',1);$$('.zc',h).forEach(c=>c.classList.add('dk'))}};
const SC=[];window.__oz.SC=SC;let sw=0;const pass=()=>{sw=0;$$('#os-landing .ty:not([data-f])').forEach(t=>{if(!t.closest('.hero')&&t.getBoundingClientRect().bottom<innerHeight*.06)full(t)});SC.forEach(f=>f())};addEventListener('scroll',()=>{if(!sw)sw=setTimeout(pass,120)},{passive:true});
})();
