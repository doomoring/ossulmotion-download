/* 홈 맨 위 로고 장면 (2026-12-10): 글꼴·색이 마구 바뀌던 글자가 ossulmotion → ossulmo 로고로 굳음(광고 첫 장면과 같은 것).
   영상이 끝나면 또렷한 로고 그림으로 바꿔 두고, 내리면 그 로고가 머리글 로고 자리로 작아지며 들어감 */
(function(){var sec=document.getElementById('os-open'),LW=document.getElementById('opLW'),LG=document.getElementById('opLogo'),S1=document.getElementById('opS1');if(!sec||!LG||!LW||!S1)return;
var A='https://cdn.jsdelivr.net/gh/doomoring/ossulmotion-download@5c9a9ea/home1210/a/',root=document.documentElement,RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function cl(v,a,b){return v<a?a:v>b?b:v}function seg(p,a,b){return cl((p-a)/(b-a),0,1)}function eio(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
var st=document.createElement('style');st.textContent='#os-landing .op-lg{position:relative;cursor:pointer}#os-landing .op-lg img{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block;opacity:0}#os-landing .op-lg.end img{opacity:1}#os-landing .op-lg video{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);max-width:none;height:auto;pointer-events:none;background:none}#os-landing .op-lg.end video{visibility:hidden}html.os-op-hl #header .xans-layout-logotop img{opacity:var(--os-hl,1);transition:none}#os-landing .op-lg img.op-om{inset:auto;left:50%;top:50%;width:150.257%;height:auto;transform:translate(-50%,-50%);opacity:1}#os-landing .op-lg.end img.op-om{display:none}';document.head.appendChild(st);
root.classList.add('os-op-hl');LG.className='op-lg';LG.setAttribute('aria-label','오쓸모');LG.innerHTML='';LG.style.cssText='opacity:1';
var im=new Image();im.src=A+'logo.webp';im.alt='';LG.appendChild(im);
var v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';v.setAttribute('aria-hidden','true');v.tabIndex=-1;
var LOGO=1517.4/2560;/* 영상 폭에서 끝 로고가 차지하는 비율 */
function layout(){var w=innerWidth,lw=w<=700?Math.min(w*.6,360):Math.min(w*.56,940);LG.style.width=lw.toFixed(1)+'px';LG.style.height=(lw*306/1441).toFixed(1)+'px';v.style.width=(lw/LOGO).toFixed(1)+'px'}
layout();addEventListener('resize',layout);
var done=false;function end(){done=true;LG.classList.add('end')}
function play(){done=false;LG.classList.remove('end');try{v.currentTime=0}catch(e){}var p=v.play();if(p&&p.catch)p.catch(end)}/* 저전력 모드처럼 저절로 재생이 막히면 바로 로고 */
var GO=location.hash==='#go'||!!window.osPicked;if(location.hash==='#go')try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}/* 2026-12-18 맨 위 띠: 처음부터 자리 잡게(0.4초 뒤 내려오며 로고를 밀어 번쩍이던 것) */var TB=document.querySelector('.main_top_banner');if(TB&&TB.getAttribute('data-ez-display')==='visible'&&getComputedStyle(TB).display==='none')TB.style.display='block';if(RM)end();else if(GO){/* 언어 고르기에서 막 옴: 그 화면 끝 장면(ossulmotion)을 먼저 두고 영상 1초부터 이어서 ossulmo 로 */var OM=new Image();OM.decoding='sync';OM.alt='';OM.className='op-om';OM.src='https://cdn.jsdelivr.net/gh/doomoring/ossulmotion-download@08cd91a436/ja/a/ossulmotion.webp';LG.appendChild(OM);LG.appendChild(v);v.style.opacity='0';v.addEventListener('ended',end);v.addEventListener('error',end);v.src=A+(innerWidth<=700?'open_m.mp4':'open.mp4');var g1=function(){try{v.currentTime=1}catch(e){}};var g0=function(){if(v.readyState>=1)g1();else v.addEventListener('loadedmetadata',g1,{once:true})};/* 페이지 글·모양이 다 읽힌 뒤(맨 위 띠 높이가 정해진 뒤)에 이어 재생 */if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',g0,{once:true});else g0();v.addEventListener('seeked',function(){var p=v.play();if(p&&p.catch)p.catch(end)},{once:true});v.addEventListener('playing',function(){var sw=function(){v.style.opacity='';OM.style.display='none';root.classList.remove('os-hold')};if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(sw);else setTimeout(sw,40)},{once:true});setTimeout(function(){if(!done&&v.currentTime<1.02)end()},4000);LG.addEventListener('click',play)}else{LG.appendChild(v);v.addEventListener('ended',end);v.addEventListener('error',end);v.src=A+(innerWidth<=700?'open_m.mp4':'open.mp4');play();setTimeout(function(){if(!done&&v.currentTime<.05)end()},5000);LG.addEventListener('click',play)}
var HL=null,last='';function head(){if(!HL||!HL.getClientRects().length)HL=[].slice.call(document.querySelectorAll('#header .xans-layout-logotop img')).filter(function(i){var r=i.getBoundingClientRect();return r.width>0&&r.height>0})[0]||null;return HL}
function frame(){requestAnimationFrame(frame);var r=sec.getBoundingClientRect(),vh=window.__VH||innerHeight;
 if(r.bottom<=-60||r.top>=vh+60){if(last!=='out'){last='out';root.style.setProperty('--os-hl','1');LW.style.visibility='hidden'}return}
 var p=cl(-r.top/(sec.offsetHeight-vh),0,1)*.15;if(p>.012&&!done){v.pause();end()}
 var k=p.toFixed(5)+innerWidth+(head()?1:0);if(k===last&&p===0)return;last=k;
 LW.style.visibility='';LW.style.transform='none';LW.style.transformOrigin='50% 50%';
 var f=eio(seg(p,.012,.11)),a=LG.getBoundingClientRect(),tx=0,ty=0,s=1;
 if(HL&&f>0){var h=HL.getBoundingClientRect();if(h.height>0){s=h.height/a.height;var b=LW.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2;
  tx=(h.left+h.width/2)-cx-((a.left+a.width/2)-cx)*s;ty=(h.top+h.height/2)-cy-((a.top+a.height/2)-cy)*s}}
 LW.style.transform='translate('+(tx*f).toFixed(1)+'px,'+(ty*f).toFixed(1)+'px) scale('+(1+(s-1)*f).toFixed(4)+')';
 LW.style.opacity=(1-seg(f,.92,1)).toFixed(3);root.style.setProperty('--os-hl',(p<.002?0:seg(f,.9,1)).toFixed(3));
 S1.style.opacity=p<.16?1:0;S1.style.pointerEvents=p<.12?'auto':'none'}
requestAnimationFrame(frame)})();
