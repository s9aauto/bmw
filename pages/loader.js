/* S9 BMW 정비제원 — 한 페이지 로더 (2026-12-15)
   아임웹 페이지 하나(예: s9a.co.kr/bmw_data)에 아래 2줄만 두면, 주소의 ?series= 값으로 시리즈 번들을 골라 띄웁니다.
     <section id="s9-bmw-page" data-token="(회원 토큰)"></section>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/bmw@main/pages/loader.js"></script>
   · /bmw_data?series=7series  → pages/7series.css + 7series.js  (?s=7 · ?series=x5 · ?series=bmw_7 · #7series 도 됨)
   · 시리즈가 없으면 이 페이지 안에 차종 선택 화면(기존 bmw_select 디자인 · select.css/select.js)을 띄움 → 카드를 누르면 같은 페이지에 ?series= 가 붙어 열림
   · 그래서 /bmw_select 페이지의 코드 위젯을 이 2줄로 바꾸면 선택 화면과 20개 시리즈 제원이 한 페이지에서 동작
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/bmw@main/pages/loader.js
   [2026-12-26] 시리즈 파일 반영 순서: ① 번들(css/js) 커밋·푸시 → ② 그 커밋 SHA(40자)를 Supabase 표 s9_page_versions(key='bmw').data 의 "ref" 에,
     버전을 "v"/"series" 에 넣음(SQL update) — 즉시 반영, 퍼지 불필요. (같은 값을 pages/versions.json 에도 적어 두면 Supabase 가 안 될 때의 예비가 됨)
     번들은 @<커밋> 주소(영구 캐시)로 받으므로 번들 파일 퍼지가 필요 없고 css/js 가 다른 판으로 섞여 나오지 않음.
   [2026-12-22] 버전표(pages/versions.json)를 페이지를 열 때마다 새로 읽음 — 시리즈 파일을 고치면 versions.json 의 값만 올리고 퍼지하면,
   브라우저에 이 로더가 예전 것으로 저장돼 있어도 방문자는 다음 접속부터 새 파일을 받음 (아임웹 위젯의 ?v= 를 다시 고칠 필요 없음). */
(function(){
  'use strict';
  var CDN = 'https://cdn.jsdelivr.net/gh/s9aauto/bmw@main/pages/';
  var V='20261228a';   // 버전표를 읽지 못했을 때 쓰는 값 (평소에는 versions.json 의 v)
  var VS={ '1series':'20261228a', '2series':'20261228a', '3series':'20261228a', '4series':'20261228a', '5series':'20261228a', '6series':'20261228a', '7series':'20261228a', '8series':'20261228a', 'x1':'20261228a', 'x2':'20261228a', 'x3':'20261228a', 'x4':'20261228a', 'x5':'20261228a', 'x6':'20261228a', 'x7':'20261228a', 'xm':'20261228a', 'z4':'20261228a', 'i3':'20261228a', 'i8':'20261228a', 'ix':'20261228a' };   // 버전표를 읽지 못했을 때 쓰는 값 (평소에는 versions.json 의 series)
  // [2026-12-26] 버전표의 ref(커밋 SHA 40자)가 있으면 시리즈 번들(css/js)과 선택 화면은 @main 이 아니라 그 커밋에서 받음.
  //   커밋 주소는 jsDelivr 가 영구 캐시(immutable)하고 처음 요청 때 GitHub 에서 그대로 가져오므로, 번들 파일은 퍼지 없이도 항상 정확한 판이 나옴
  //   (@main 은 jsDelivr 원본 캐시가 몇 분~몇 시간 예전 판을 주는 일이 있음). 퍼지는 versions.json 하나만.
  var REF='14e1d5b7048d526aff097734192a32386364fdb9';   // 버전표를 읽지 못했을 때 쓰는 커밋 (평소에는 버전표의 ref)
  // [2026-12-26] 버전표는 Supabase(page-versions, 캐시 없음)에서 먼저 읽고, 안 되면 jsDelivr 의 versions.json, 그것도 안 되면 위 내장값.
  //   → 반영 = s9_page_versions 표의 행 갱신 (퍼지 없이 즉시). jsDelivr @main 원본 캐시가 늦어도 영향 없음
  var VER_API='https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/page-versions?key=bmw';
  function base(){ return REF ? ('https://cdn.jsdelivr.net/gh/s9aauto/bmw@'+REF+'/pages/') : CDN; }
  var SERIES = [
    { key:'1series', n:'1', name:'1시리즈' },
    { key:'2series', n:'2', name:'2시리즈' },
    { key:'3series', n:'3', name:'3시리즈' },
    { key:'4series', n:'4', name:'4시리즈' },
    { key:'5series', n:'5', name:'5시리즈' },
    { key:'6series', n:'6', name:'6시리즈' },
    { key:'7series', n:'7', name:'7시리즈' },
    { key:'8series', n:'8', name:'8시리즈' },
    { key:'x1', n:'x1', name:'X1' },
    { key:'x2', n:'x2', name:'X2' },
    { key:'x3', n:'x3', name:'X3' },
    { key:'x4', n:'x4', name:'X4' },
    { key:'x5', n:'x5', name:'X5' },
    { key:'x6', n:'x6', name:'X6' },
    { key:'x7', n:'x7', name:'X7' },
    { key:'xm', n:'xm', name:'XM' },
    { key:'z4', n:'z4', name:'Z4' },
    { key:'i3', n:'i3', name:'i3' },
    { key:'i8', n:'i8', name:'i8' },
    { key:'ix', n:'ix', name:'iX' }
  ];
  var BY = {}; SERIES.forEach(function(s){ BY[s.key]=s; });   // 시리즈를 추가하면 여기에 한 줄 + pages/<key>.css|js + select.js 의 bmwModels
  // 주소에서 시리즈 키 찾기: ?series=7series · ?s=7 · ?series=bmw_7 · ?series=7_series · #x5
  function norm(v){ v=String(v||'').toLowerCase().trim().replace(/^bmw[_\-\s]*/,'').replace(/[_\-\s]*series[_\-\s]*(data)?$/,'').replace(/[^a-z0-9]/g,''); if(!v) return ''; if(BY[v]) return v; if(BY[v+'series']) return v+'series'; return ''; }
  function pick(){
    var q; try{ q=new URLSearchParams(location.search); }catch(e){ q=null; }
    var fixed=document.querySelector('[data-series-fixed]');   // 시리즈 전용 페이지: <section id="s9-bmw-page" data-series-fixed="5series" …>
    var cand=[fixed&&fixed.getAttribute('data-series-fixed'), q&&q.get('series'), q&&q.get('s'), q&&q.get('model'), (location.hash||'').replace(/^#/,'')];
    for(var i=0;i<cand.length;i++){ var k=norm(cand[i]); if(k) return k; }
    return '';
  }
  var cs=document.currentScript;
  var root=document.getElementById('s9-bmw-page');
  if(!root){ root=document.createElement('section'); root.id='s9-bmw-page'; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  var key=pick();

  function start(){
  // ── 시리즈 없음: 차종 선택 화면 (기존 bmw_select 위젯 디자인 · pages/select.css + select.js) ──
  if(!key){
    var sl=document.createElement('link'); sl.rel='stylesheet'; sl.href=base()+'select.css?v='+V; document.head.appendChild(sl);
    var ss=document.createElement('script'); ss.src=base()+'select.js?v='+V; ss.async=false;
    ss.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">차종 선택 화면을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</div>'; };
    (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(ss, cs?cs.nextSibling:null);
    return;
  }

  // ── 시리즈 번들 불러오기 ──
  var cfg=BY[key];
  root.id='s9-bmw-'+cfg.n+'-series-page';          // 번들이 찾는 루트 id (data-token 은 같은 요소에 그대로 남음)
  root.setAttribute('data-series', key);
  var link=document.createElement('link'); link.rel='stylesheet'; link.href=base()+key+'.css?v='+(VS[key]||V); document.head.appendChild(link);
  var sc=document.createElement('script'); sc.src=base()+key+'.js?v='+(VS[key]||V); sc.async=false;
  sc.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">정비제원 페이지를 불러오지 못했습니다 ('+key+'). 잠시 후 다시 시도해 주세요.</div>'; };
  (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(sc, cs?cs.nextSibling:null);
  }

  // ── 버전표를 새로 읽은 뒤 시작 (3.5초 안에 못 읽으면 위의 값으로 시작) ──
  var began=false;
  function go(j){ if(began) return; began=true;
    try{ if(j&&typeof j==='object'){ if(j.v) V=String(j.v); if(j.series&&typeof j.series==='object'){ for(var k in j.series){ if(Object.prototype.hasOwnProperty.call(j.series,k)&&/^[0-9a-z]{6,20}$/i.test(String(j.series[k]))) VS[k]=String(j.series[k]); } } if(!/^[0-9a-z]{6,20}$/i.test(V)) V='20261215g';
      if(j.ref&&/^[0-9a-f]{40}$/i.test(String(j.ref))) REF=String(j.ref).toLowerCase(); } }catch(e){}
    start(); }
  try{
    var tm=setTimeout(function(){ go(null); }, 3500);
    function viaCdn(){ return fetch(CDN+'versions.json', {cache:'no-store'}).then(function(r){ return r.ok?r.json():null; }); }
    fetch(VER_API, {cache:'no-store'}).then(function(r){ return r.ok?r.json():null; })
      .then(function(j){ return (j&&j.v)?j:viaCdn(); }, viaCdn)
      .then(function(j){ clearTimeout(tm); go(j); }).catch(function(){ clearTimeout(tm); go(null); });
  }catch(e){ go(null); }
})();
