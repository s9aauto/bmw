/* S9 데이터 검수함 로더 (2026-12-27)
   아임웹 /s9team 페이지의 코드 위젯에 이 2줄만:
     <section id="s9-review"></section>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/bmw@<커밋 SHA>/pages/review-loader.js"></script>
   · 버전표는 Supabase page-versions?key=review (캐시 없음) → 없으면 아래 내장값. {"v":"…","ref":"<커밋 SHA 40자>"}
   · review.css / review.js 는 버전표의 ref 커밋 주소(영구 캐시)에서 받음 → 반영 = 번들 커밋·푸시 후 s9_page_versions(key='review') 갱신. 퍼지 불필요
   · 이 로더 자체는 위젯에 커밋 고정으로 들어가므로 거의 바꿀 일이 없음 */
(function(){
  'use strict';
  var V='20261227a';
  var REF='c08258726ae0eac848c741dcaa345262fd9dd2b2';   // 버전표를 읽지 못했을 때 쓰는 커밋 (평소에는 버전표의 ref) — 비어 있으면 @main
  var VER_API='https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/page-versions?key=review';
  function base(){ return 'https://cdn.jsdelivr.net/gh/s9aauto/bmw@'+(REF||'main')+'/pages/'; }
  var cs=document.currentScript;
  var root=document.getElementById('s9-review');
  if(!root){ root=document.createElement('section'); root.id='s9-review'; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  root.innerHTML='<div style="padding:28px 12px;text-align:center;color:#6b7280;font-size:14px">검수함을 여는 중...</div>';
  var began=false;
  function start(j){
    if(began) return; began=true;
    try{ if(j&&typeof j==='object'){ if(j.v) V=String(j.v).replace(/[^0-9a-z]/gi,'').slice(0,20)||V; if(j.ref&&/^[0-9a-f]{40}$/i.test(String(j.ref))) REF=String(j.ref).toLowerCase(); } }catch(e){}
    var link=document.createElement('link'); link.rel='stylesheet'; link.href=base()+'review.css?v='+V; document.head.appendChild(link);
    var sc=document.createElement('script'); sc.src=base()+'review.js?v='+V; sc.async=false;
    sc.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">검수함을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</div>'; };
    (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(sc, cs?cs.nextSibling:null);
  }
  try{
    var tm=setTimeout(function(){ start(null); }, 3500);
    fetch(VER_API,{cache:'no-store'}).then(function(r){ return r.ok?r.json():null; }).then(function(j){ clearTimeout(tm); start(j); }).catch(function(){ clearTimeout(tm); start(null); });
  }catch(e){ start(null); }
})();
