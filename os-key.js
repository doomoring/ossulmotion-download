;(function(){/* 2026-12-04 결제 완료·마이쇼핑 주문 상세에 라이선스 키 바로 보여 주기 (서버 /v1/order/key) */
var P=location.pathname,onRes=P.indexOf('/order/order_result.html')===0,onDet=P.indexOf('/myshop/order/detail.html')===0;if(!onRes&&!onDet)return;
var API='https://ossul-license.doomoastro.workers.dev';try{var o=localStorage.getItem('os_api');if(o&&/^http:\/\/127\.0\.0\.1:\d+$/.test(o))API=o}catch(x){}
var T={title:'라이선스 키',load:'키를 불러오는 중이에요…',wait:'키를 만드는 중이에요. 잠시만 기다려 주세요.',slow:'시간이 조금 걸리고 있어요. 잠시 뒤 새로고침하거나 주문 이메일을 확인해 주세요.',note:'프리미어 패널에 이 키를 넣으면 정품으로 바뀌어요. 같은 키를 주문 이메일로도 보냈어요.',renew:'월 구독이 연장됐어요. 쓰던 키 그대로 30일이 늘어났어요.',ask:'주문할 때 적은 이메일을 넣으면 키를 보여 드려요.',ph:'주문 이메일',btn:'키 보기',bad:'주문 이메일이 맞지 않아요. 다시 확인해 주세요.',err:'키를 불러오지 못했어요. 잠시 뒤 다시 해 주세요.',off:'이 주문의 키는 취소됐어요.',none:'이 주문의 키를 찾지 못했어요. 주문 이메일을 다시 확인하거나 고객센터로 알려 주세요.',copy:'복사',copied:'복사됨'};
function el(t,css,txt){var e=document.createElement(t);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e}
function run(){
 var no='',em='',h=document.getElementById('os-oe');if(h){no=(h.getAttribute('data-n')||'').trim();em=(h.getAttribute('data-e')||'').trim()}
 if(!/^\d{8}-\d{7}$/.test(no)){var m=location.search.match(/order_id=(\d{8}-\d{7})/)||(document.body.innerText||'').match(/\d{8}-\d{7}/);no=m?(m[1]||m[0]):''}
 if(!/^\d{8}-\d{7}$/.test(no)||document.getElementById('os-key'))return;
 if(!/@/.test(em)){em='';try{em=sessionStorage.getItem('os_oe_'+no)||''}catch(x){}}
 var box=el('div','margin:0 auto 24px;padding:22px 24px;border:1px solid #2A2B31;border-radius:14px;background:#1D1E22;color:#E6E7EA;font-size:15px;line-height:1.6;box-sizing:border-box;text-align:left');box.id='os-key';box.setAttribute('role','status');
 box.appendChild(el('div','font-size:13px;color:#8E939B;margin-bottom:10px',T.title));var body=el('div');box.appendChild(body);
 var ta=document.querySelector('.myshopArea > .titleArea'),ra=document.querySelector('#mCafe24Order .resultArea,.xans-order-result .resultArea'),paid=document.getElementById('os-paid');
 if(paid&&paid.parentNode){paid.parentNode.insertBefore(box,paid.nextSibling)}else if(ra){box.style.marginTop='16px';ra.parentNode.insertBefore(box,ra.nextSibling)}else if(ta){box.style.margin='0 0 24px';ta.parentNode.insertBefore(box,ta.nextSibling)}else{var c=document.querySelector('#contents')||document.body;c.insertBefore(box,c.firstChild)}
 function msg(t,col){body.innerHTML='';body.appendChild(el('div','color:'+(col||'#A6ABB3'),t))}
 function show(d){body.innerHTML='';var ks=d.keys||[];if(d.renewed)body.appendChild(el('div','color:#E6E7EA;margin-bottom:10px',T.renew));
  ks.forEach(function(k){var row=el('div','display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px');var code=el('code','font:600 18px/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.04em;color:#F5F5F7;word-break:break-all',k.key);row.appendChild(code);
   if(k.status&&k.status!=='active'){row.appendChild(el('span','font-size:13px;color:#FF8A7A',T.off))}else{var b=el('button','height:34px;padding:0 14px;border:1px solid #393B42;border-radius:8px;background:transparent;color:#F5F5F7;font-size:13px;cursor:pointer',T.copy);b.type='button';b.onclick=function(){var done=function(){b.textContent=T.copied;b.style.borderColor='#2FD36B';setTimeout(function(){b.textContent=T.copy;b.style.borderColor='#393B42'},1600)};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(k.key).then(done,function(){sel(code);done()})}else{sel(code);try{document.execCommand('copy')}catch(x){}done()}};row.appendChild(b)}
   body.appendChild(row)});
  body.appendChild(el('div','font-size:13px;color:#8E939B',T.note))}
 function sel(n){try{var r=document.createRange();r.selectNodeContents(n);var s=getSelection();s.removeAllRanges();s.addRange(r)}catch(x){}}
 function ask(bad){body.innerHTML='';body.appendChild(el('div','color:#A6ABB3;margin-bottom:12px',bad===2?T.none:bad?T.bad:T.ask));if(bad)body.firstChild.style.color='#FF8A7A';var f=el('form','display:flex;gap:8px;flex-wrap:wrap');var i=el('input','flex:1 1 220px;height:42px;padding:0 12px;border:1px solid #393B42;border-radius:8px;background:#17181B;color:#F5F5F7;font-size:15px;box-sizing:border-box');i.type='email';i.placeholder=T.ph;i.required=true;i.autocomplete='email';var s=el('button','height:42px;padding:0 18px;border:0;border-radius:8px;background:#2FD36B;color:#0E1A12;font-weight:600;font-size:14px;cursor:pointer',T.btn);s.type='submit';f.appendChild(i);f.appendChild(s);f.onsubmit=function(e){e.preventDefault();em=i.value.trim();get(0)};body.appendChild(f)}
 function get(n){if(!em){ask(false);return}if(!n)msg(T.load);
  fetch(API+'/v1/order/key',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({orderNo:no,contact:em})}).then(function(r){return r.json()}).then(function(d){
   if(d&&d.ok&&d.keys&&d.keys.length){try{sessionStorage.setItem('os_oe_'+no,em)}catch(x){}show(d);return}
   if(d&&d.ok&&d.pending){if(onDet){ask(2);return}if(n<15){msg(T.wait);setTimeout(function(){get(n+1)},4000)}else msg(T.slow);return}
   if(d&&d.code==='order_not_found'){if(onDet||!h)ask(true);else msg(T.slow);return}
   msg(T.err)}).catch(function(){msg(T.err)})}
 get(0)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()})();
