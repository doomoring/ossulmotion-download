
(()=>{
const Z=window.__oz;if(!Z)return;queueMicrotask(()=>document.documentElement.classList.add('oz-rdy'));
const M=window.__oz.MO(),KF=M?.5:1,GP=innerWidth<=760?'gpm':'gp';
const A=(document.currentScript.src||'').replace(/[^/]*$/,'')+'a/',{cur,box,ripple,R,MO,RM}=Z,sleep=ms=>Z.sleep(ms*KF),$=(q,r)=>(r||document).querySelector(q),$$=(q,r)=>[...(r||document).querySelectorAll(q)];
const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

const mk=(T,l,o)=>{const c=cur(l,o);if(M){const to=c.to;c.to=(x,y,d)=>to(x,y,(d||Math.min(620,170+Math.hypot(x-c.x,y-c.y)*.62))*KF)}T.c.push(c);if(T.x){c.e.style.display='none';c.bye()}return c};
const tw=(T,d,f)=>new Promise(ok=>{d*=KF;const t0=performance.now();const s=n=>{if(T.x)return ok();const k=Math.max(0,Math.min(1,(n-t0)/d));f(k);k<1?requestAnimationFrame(s):ok()};requestAnimationFrame(s)});

async function drag(T,el,c,{d=460,x=0,r=16,go=0}={}){let b=box(el);await c.to(b.l,x?b.t+b.h*.62:b.t,go||undefined);if(T.x)return;b=box(el);el.classList.add('oz1');await tw(T,d,k=>{const e=io(k);el.style.clipPath=`inset(0 ${(1-e)*100}% ${x?0:(1-e)*100}% 0 round ${r}px)`;c.at(b.l+b.w*e,x?b.t+b.h*.62:b.t+b.h*e)});if(!T.x)el.style.clipPath=''}
const pop=(e,d=380)=>{e.classList.add('oz1');e.animate([{transform:'translateY(5px)',opacity:0},{transform:'none',opacity:1}],{duration:d,easing:'cubic-bezier(.2,.7,.3,1)'})};
const press=(c)=>{ripple(c.x,c.y);c.e.firstChild.animate([{scale:1},{scale:.8},{scale:1}],{duration:190})};

function scene(sec,at,build,clear){if(!sec)return;if(RM){$$('.mk',sec).concat(sec.matches('.mk')?[sec]:[]).forEach(e=>e.classList.add('oz1'));build.still&&build.still();return}
 let T=null;
 const fin=()=>{if(!T||T.end)return;T.end=1;if(!T.ok){T.x=1;T.c.forEach(c=>c.bye());$$('.mk',sec).concat(sec.matches('.mk')?[sec]:[]).forEach(e=>{e.classList.add('oz1');e.style.clipPath=''});build.still&&build.still()}};
 const go=()=>{if(T)return;const t=T={x:0,c:[]};build(t).then(()=>{if(!t.x)t.ok=1}).catch(()=>{})};
 new IntersectionObserver(e=>{if(e[0].isIntersecting)go()},{rootMargin:M?'0px 0px -3% 0px':'0px 0px -18% 0px'}).observe(at||sec);
 {const el=at||sec;Z.SC.push(()=>{if(T&&T.end)return;const r=el.getBoundingClientRect();if(r.height&&r.bottom<innerHeight*.12){go();fin()}});new IntersectionObserver(e=>{const r=e[0].boundingClientRect;if(!e[0].isIntersecting&&r.height&&r.bottom<innerHeight*.5){go();fin()}},{rootMargin:'-22% 0px 0px 0px'}).observe(el)}}

const near=(T,el)=>new Promise(ok=>{const o=new IntersectionObserver(e=>{if(e[0].isIntersecting||e[0].boundingClientRect.bottom<0||T.x){o.disconnect();ok()}},{rootMargin:'0px 0px -3% 0px'});o.observe(el)});


{const n=$('#oz-num'),w=n&&n.parentNode;if(n){const V=+((window.OS_STATS||{}).total||n.textContent);const b=async T=>{n.style.cssText+=';display:inline-block;text-align:right;font-variant-numeric:tabular-nums';n.textContent=V;n.style.minWidth=n.offsetWidth+'px';n.textContent='0';w.style.transition='opacity .5s';let lt=0;const c=mk(T,'Presets');let q=box(w);const x0=q.l+q.w/2-70,y=q.t+q.h*.7;await c.to(x0,y);if(T.x)return;w.style.opacity=1;await tw(T,1150,k=>{const e=1-Math.pow(1-k,3);const t=performance.now();if(k===1||t-lt>64){lt=t;n.textContent=Math.round(V*e)}c.at(x0+e*260,y)});n.style.minWidth='';await sleep(160);c.bye()};b.still=()=>{n.textContent=V;n.style.minWidth='';w.style.opacity=1};if(!RM)w.style.opacity=0;scene(w,w,b,()=>{w.style.opacity=0});const k=$('#os-about .ab-c');if(k){k.classList.remove('rv');k.classList.add('mk');scene(k,k,async T=>{await sleep(420);const c=mk(T,'Text');await drag(T,k,c,{d:420,x:1,r:0});c.bye()})}}}


{const s=$('#p2');if(s){const row=$$('.stg',s),fr=$('#p2f'),tl=$('.tl',s),ph=$('.oz-ph2',s),h=$('h2',s),bar=i=>$('.tb[data-i="'+i+'"]',s),SEL=[3,3,2,0],K=['In','Hold','Emphasis','Out'];
 [fr,tl,...row,...$$('.chs span',s),...$$('.tb',s)].forEach(e=>e.classList.add('mk'));row.forEach((r,i)=>{bar(i).querySelector('em').textContent=$$('.chs span',r)[SEL[i]].textContent});
 const build=async T=>{const P=mk(T,'Panel');const a=drag(T,fr,P,{d:640}).then(()=>P.bye());
  const L=mk(T,'Timing');const b=sleep(260).then(()=>drag(T,tl,L,{d:520})).then(()=>L.bye());
  let last;await Promise.all([a,...row.map(async(r,i)=>{await sleep(120+i*130);const c=mk(T,K[i],{c:getComputedStyle(r).getPropertyValue('--c')});await drag(T,r,c,{d:360});const ch=$$('.chs span',r);
   for(const e of ch){if(T.x)return;const q=box(e);if(q.w<2)continue;await c.to(q.l+q.w*.5,q.t+q.h*.7,95);pop(e)}
   const e=ch[SEL[i]],q=box(e);await c.to(q.l+q.w*.6,q.t+q.h*.6,170);if(T.x)return;press(c);e.classList.add('sel');c.label(K[i]+' · '+e.textContent);await sleep(150);await b;if(T.x)return;await drag(T,bar(i),c,{d:i===1?620:420,x:1,r:7});if(i===3)last=c;else{await sleep(90);c.bye()}})]);
  if(T.x)return;
  const c=last,q=box($('.tlt',s));c.label('Play');await c.to(q.l,q.t+6,420);if(T.x)return;ph.style.opacity=1;if(!M)h.animate([{transform:'scale(.2)',opacity:0,easing:'cubic-bezier(.3,1.7,.5,1)'},{transform:'scale(1)',opacity:1,offset:.2,easing:'linear'},{transform:'scale(1.07)',offset:.4},{transform:'scale(1.08) translate(-1.2%,1%) rotate(-1.4deg)',offset:.44},{transform:'scale(1.08) translate(1.2%,-1%) rotate(1.4deg)',offset:.48},{transform:'scale(1.08) translate(-1%,-1%) rotate(-1deg)',offset:.52},{transform:'scale(1.08)',offset:.57},{transform:'scale(1.12)',opacity:1,offset:.78,easing:'ease-in'},{transform:'scale(1.12)',opacity:0,offset:.95},{transform:'scale(1)',opacity:0}],{duration:2300});
  await tw(T,M?3200:2300,k=>{ph.style.left=k*100+'%';c.at(q.l+q.w*k,q.t+6)});if(T.x)return;if(!M)h.animate([{opacity:0},{opacity:1}],{duration:420});ph.style.opacity=0;c.bye()};
 build.still=()=>{ph.style.opacity=0;h.getAnimations().forEach(a=>a.cancel());row.forEach((r,i)=>$$('.chs span',r)[SEL[i]].classList.add('sel'))};
 scene(s,$('.sticky',s),build,()=>{ph.style.opacity=0;h.getAnimations().forEach(a=>a.cancel())})}}


{const s=$('#oz-gen'),w=s&&$('.gz-wall',s);if(s){
 
 const G=[["variety", "80s TV", [[20.23, 39.72, 60.86, 24.58], [6.02, 80.42, 87.97, 13.61]]], ["news", "News", [[5.47, 80.56, 92.27, 15], [0, 94.17, 100, 5.83]]], ["vlog", "Vlog", [[23.83, 40.83, 52.42, 19.03], [27.5, 89.17, 44.92, 5.69]]], ["docu", "Documentary", [[23.91, 60.83, 50.08, 17.64], [23.13, 85.83, 53.67, 7.22]]], ["vhs", "VHS", [[12.5, 56.94, 74.77, 16.39], [1.88, 10.28, 95.31, 79.58]]], ["webtoon", "Webtoon", [[49.69, 20, 50.31, 76.67], [0, 33.89, 67.66, 66.11], [7.73, 12.22, 26.25, 15.56]]], ["bit", "8-bit", [[15.16, 36.67, 68.75, 23.19]]], ["sports", "Sports", [[21.25, 83.89, 57.5, 16.11], [23.91, 52.5, 52.19, 24.31]]], ["ad", "Commercial", [[2.34, 25.28, 36.95, 51.53], [39.06, 39.44, 21.88, 21.25]]], ["anime", "Anime", [[0, 0, 100, 100]]]];
 w.innerHTML=G.map((g,i)=>`<button type="button" class="gz-c gz${i}" aria-label="${g[1]} larger view"><span class="gz-f mk"><img class="mk" src="${A}c0.jpg" alt="">${g[2].map((p,j)=>`<i class="mk" style="left:${p[0]}%;top:${p[1]}%;width:${p[2]}%;height:${p[3]}%;background-image:url(${A}${GP}/${g[0]}_${p[4]??j}.webp)"></i>`).join('')}</span><b class="mk">${g[1]}</b></button>`).join('');
 const C=$$('.gz-c',w);let done=0;
 const build=async T=>{done=0;await Promise.all(C.map(async(t,i)=>{if(M)await near(T,t);else await sleep([0,90,200,310,160,420,520,60,380,260][i]);if(T.x)return;const f=$('.gz-f',t),im=$('img',f),c=mk(T,G[i][1]);
   await drag(T,f,c,{d:i===0||i===7?560:420,r:10});if(T.x)return;const b=box(f);im.classList.add('oz1');im.animate([{opacity:0,transform:'scale(1.18)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.16,1,.3,1)'});await sleep(R(110,200));
   for(const p of $$('i',f)){if(T.x)return;const q=box(p),y=q.t+q.h*(q.h>b.h*.7?.5:.78);await c.to(q.l+2,y,R(190,270));if(T.x)return;p.classList.add('oz1');await tw(T,170+q.w*.7,k=>{const e=io(k);p.style.clipPath=`inset(-10% ${(1-e)*100}% -10% 0)`;c.at(q.l+q.w*e,y)});if(!T.x)p.style.clipPath='';await sleep(40)}
   if(T.x)return;$('b',t).classList.add('oz1');await sleep(R(60,240));c.bye()}));if(!T.x)done=1};
 build.still=()=>{done=1};scene(s,w,build,()=>{done=0});
 
 addEventListener('load',()=>setTimeout(()=>G.forEach(g=>g[2].forEach((p,j)=>{new Image().src=`${A}${GP}/${g[0]}_${p[4]??j}.webp`})),2500));
 
 w.addEventListener('click',e=>{const t=e.target.closest('.gz-c');if(!t||!(done||RM))return;const big=C.filter(c=>/\bgz[07]\b/.test(c.className));if(big.includes(t))return;const r=t.getBoundingClientRect(),o=big.sort((a,b)=>{const d=c=>{const q=c.getBoundingClientRect();return Math.hypot(q.left+q.width/2-r.left,q.top+q.height/2-r.top)};return d(a)-d(b)})[0];const p=[t,o].map(c=>c.getBoundingClientRect()),x=t.className;t.className=o.className;o.className=x;t.style.zIndex=3;if(!RM)[t,o].forEach((c,i)=>{const q=c.getBoundingClientRect();c.animate([{transformOrigin:'0 0',transform:`translate(${p[i].left-q.left}px,${p[i].top-q.top}px) scale(${p[i].width/q.width})`},{transformOrigin:'0 0',transform:'none'}],{duration:620,easing:'cubic-bezier(.6,0,.15,1)'})});setTimeout(()=>t.style.zIndex='',640)})}}


{const s=$('#os-more');if(s){const I=['Apply at once','Webtoon captions','Anime captions','Favorites','My presets','Save combos','Font per line','Transitions','In · Out','Stack beat motion','Fill vertical video','Auto captions','Beat sync','Silence remover','Layouts'],J=['Transitions','Sound effects','Captions','In · Out','Theme captions','Fun text','3D shapes','Webtoon captions','Anime captions','Shapes','Emphasis','Variety · Picks','Loop','Zoom','Shadows','Easing curves','Sound balance','Safe-zone guide','Beat sync','Silence remover','Auto captions'];
 const bd=$$('.mo-band',s).map((e,k)=>{const t=$('.mo-trk',e);t.innerHTML=(k?J:I).concat(k?J:I,k?J:I).map(x=>`<span>${x}</span>`).join('');return{e,t,k,x:0,v:0,dn:0}});let vis=0;
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;vis&&!RM&&requestAnimationFrame(f)}).observe(s);let lt=0;const f=n=>{if(!vis)return;const dt=Math.min(40,n-lt);lt=n;bd.forEach(o=>{if(!o.dn){o.x+=(o.k?-1:1)*dt*.035+o.v;o.v*=.93}const w=o.t.scrollWidth/3||1;o.t.style.transform=`translate3d(${-(((o.x%w)+w)%w)}px,0,0)`});requestAnimationFrame(f)};
 bd.forEach(o=>{o.e.addEventListener('pointerdown',e=>{o.dn=1;o.lx=e.clientX;o.e.setPointerCapture(e.pointerId)});o.e.addEventListener('pointermove',e=>{if(!o.dn)return;o.v=o.lx-e.clientX;o.x+=o.v;o.lx=e.clientX});['pointerup','pointercancel'].forEach(q=>o.e.addEventListener(q,()=>o.dn=0))});
 const pull=async(T,o,wait)=>{await sleep(wait);const c=mk(T,o.k?'More features':'Tape'),sl=Math.tan((o.k?3:-4)*Math.PI/180),b=box(o.e),W=innerWidth,cy=b.t+b.h/2,at=e=>{const x=o.k?W*(1-e):W*e;return[x,cy+(x-W/2)*sl]};const p=at(0);await c.to(p[0]+(o.k?20:-20),p[1],420);if(T.x)return;o.e.classList.add('oz1');const ew=o.e.offsetWidth,off=(ew-W)/2;await tw(T,900,k=>{const e=io(k),[x,y]=at(e),cut=(o.k?x+off:ew-x-off)/ew*100;o.e.style.clipPath=o.k?`inset(-20% 0 -20% ${cut}%)`:`inset(-20% ${cut}% -20% 0)`;c.at(x,y)});if(!T.x)o.e.style.clipPath='';c.bye()};
 bd.forEach(o=>o.e.classList.add('mk'));scene(s,$('.mo-c',s),T=>Promise.all(bd.map((o,i)=>pull(T,o,500+i*260))))}}


{const s=$('#os-start .pl2');if(s){const cd=$$('.pl2-c',s),bt=cd.map(c=>$('.pl2-btn',c)),li=$$('.pl2-list li',s),ls=$('.pl2-list',s),tr=$('.pl2-trial',s),fn=$('.pl2-fine',s);[...cd,...bt,...li,ls,tr,fn].forEach(e=>e.classList.add('mk'));
 scene(s,s,async T=>{await Promise.all(cd.map(async(e,i)=>{await sleep(i*140);const c=mk(T,'Subscribe');await drag(T,e,c,{d:520,r:24});await drag(T,bt[i],c,{d:300,x:1,r:99});if(T.x)return;press(c);await sleep(140);if(i===cd.length-1){await drag(T,tr,c,{d:380,x:1,r:99});await drag(T,fn,c,{d:260,x:1,r:0})}c.bye()}))});
 const st=$('#os-start .pl2-list');scene(st,st,async T=>{const c=mk(T,'What’s included');const a=drag(T,ls,c,{d:560,r:24}).then(()=>c.bye());await Promise.all(li.map(async(e,i)=>{await sleep(330+i*80);const k=mk(T,'0'+(i+1));await drag(T,e,k,{d:330,x:1,r:0});k.bye()}));await a})}}

{const n=$('#os-start .pln'),d=$('#os-download');if(n){n.classList.remove('rv');n.classList.add('mk');scene(n,n,async T=>{const c=mk(T,'Info');await drag(T,n,c,{d:620,x:1,r:0});c.bye()})}
 if(d){d.classList.remove('rv');const a=$$('.dl2 a',d),o=[...d.children].filter(e=>!e.classList.contains('dl2'));[...a,...o].forEach(e=>e.classList.add('mk'));scene(d,d,T=>Promise.all([...a,...o].map(async(e,i)=>{await sleep(i*110);const c=mk(T,i<a.length?['Mac','Windows'][i]||'Download':'Info');await drag(T,e,c,{d:380,x:1,r:i<a.length?99:0});if(i<a.length&&!T.x){press(c);await sleep(120)}c.bye()})))}}
})();
