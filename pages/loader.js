/* S9 BMW 정비제원 — 한 페이지 로더 (2026-12-15)
   아임웹 페이지 하나(예: s9a.co.kr/bmw_data)에 아래 2줄만 두면, 주소의 ?series= 값으로 시리즈 번들을 골라 띄웁니다.
     <section id="s9-bmw-page" data-token="(회원 토큰)"></section>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/bmw@main/pages/loader.js"></script>
   · /bmw_data?series=7series  → pages/7series.css + 7series.js  (?s=7 · ?series=x5 · ?series=bmw_7 · #7series 도 됨)
   · 시리즈가 없으면 이 페이지 안에 차종 선택 화면을 띄움 → 카드를 누르면 같은 페이지에 ?series= 가 붙어 열림
   · 차종 선택 페이지(/bmw_select)의 카드 링크는 /bmw_data?series=<key> 로 바꾸면 됨 (또는 /bmw_select 자체를 이 로더로 교체)
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/bmw@main/pages/loader.js */
(function(){
  'use strict';
  var CDN = 'https://cdn.jsdelivr.net/gh/s9aauto/bmw@main/pages/';
  var SERIES = [
    { key:'1series', n:'1',  name:'1시리즈', grp:'세단·쿠페', sub:'F70 · F40 · F20 · E87' },
    { key:'2series', n:'2',  name:'2시리즈', grp:'세단·쿠페', sub:'G42 · F44 · F22 · F45/F46' },
    { key:'3series', n:'3',  name:'3시리즈', grp:'세단·쿠페', sub:'G20 · F30 · E90 · E46 · E36 · E30' },
    { key:'4series', n:'4',  name:'4시리즈', grp:'세단·쿠페', sub:'G22 · F32' },
    { key:'5series', n:'5',  name:'5시리즈', grp:'세단·쿠페', sub:'G60 · G30 · F10 · E60 · E39 · E34' },
    { key:'6series', n:'6',  name:'6시리즈', grp:'세단·쿠페', sub:'G32 · F12/F06 · E63' },
    { key:'7series', n:'7',  name:'7시리즈', grp:'세단·쿠페', sub:'G70 · G11 · F01 · E65' },
    { key:'8series', n:'8',  name:'8시리즈', grp:'세단·쿠페', sub:'G14/G15/G16 · E31' },
    { key:'x1', n:'x1', name:'X1', grp:'X · SAV', sub:'U11 · F48 · E84' },
    { key:'x2', n:'x2', name:'X2', grp:'X · SAV', sub:'U10 · F39' },
    { key:'x3', n:'x3', name:'X3', grp:'X · SAV', sub:'G01 · F25 · E83' },
    { key:'x4', n:'x4', name:'X4', grp:'X · SAV', sub:'G02 · F26' },
    { key:'x5', n:'x5', name:'X5', grp:'X · SAV', sub:'G05 · F15 · E70' },
    { key:'x6', n:'x6', name:'X6', grp:'X · SAV', sub:'G06 · F16 · E71' },
    { key:'x7', n:'x7', name:'X7', grp:'X · SAV', sub:'G07 · G07 LCI' },
    { key:'xm', n:'xm', name:'XM', grp:'X · SAV', sub:'G09' },
    { key:'z4', n:'z4', name:'Z4', grp:'로드스터', sub:'G29 · E89 · E85/E86' },
    { key:'i3', n:'i3', name:'i3', grp:'전기 · i', sub:'I01' },
    { key:'i8', n:'i8', name:'i8', grp:'전기 · i', sub:'I12 · I15' },
    { key:'ix', n:'ix', name:'iX', grp:'전기 · i', sub:'I20 · iX1(U11) · iX2(U10) · iX3(G08)' }
  ];
  var BY = {}; SERIES.forEach(function(s){ BY[s.key]=s; });
  // 주소에서 시리즈 키 찾기: ?series=7series · ?s=7 · ?series=bmw_7 · ?series=7_series · #x5
  function norm(v){ v=String(v||'').toLowerCase().trim().replace(/^bmw[_\-\s]*/,'').replace(/[_\-\s]*series[_\-\s]*(data)?$/,'').replace(/[^a-z0-9]/g,''); if(!v) return ''; if(BY[v]) return v; if(BY[v+'series']) return v+'series'; return ''; }
  function pick(){
    var q; try{ q=new URLSearchParams(location.search); }catch(e){ q=null; }
    var cand=[q&&q.get('series'), q&&q.get('s'), q&&q.get('model'), (location.hash||'').replace(/^#/,'')];
    for(var i=0;i<cand.length;i++){ var k=norm(cand[i]); if(k) return k; }
    return '';
  }
  var cs=document.currentScript;
  var root=document.getElementById('s9-bmw-page');
  if(!root){ root=document.createElement('section'); root.id='s9-bmw-page'; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  var key=pick();

  // ── 시리즈 없음: 차종 선택 화면 ──
  if(!key){
    var base=location.pathname;
    var css='#s9-bmw-page .s9sel{font-family:"GmarketSansMedium","Pretendard",-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;max-width:1100px;margin:0 auto;padding:28px 16px 48px;color:#111827}'
      +'#s9-bmw-page .s9sel h2{font-size:22px;margin:0 0 4px;color:#0b5d3b}#s9-bmw-page .s9sel .s9sel-sub{font-size:13px;color:#6b7280;margin:0 0 18px}'
      +'#s9-bmw-page .s9sel h3{font-size:14px;color:#a8862d;margin:18px 0 8px;letter-spacing:.04em}'
      +'#s9-bmw-page .s9sel-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}'
      +'#s9-bmw-page .s9sel-card{display:block;text-decoration:none;color:#111827;background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:14px 14px 12px;transition:.15s;min-width:0}'
      +'#s9-bmw-page .s9sel-card:hover{border-color:#c7a54b;box-shadow:0 4px 14px rgba(0,0,0,.08);transform:translateY(-2px)}'
      +'#s9-bmw-page .s9sel-card b{display:block;font-size:20px;color:#0b5d3b;line-height:1.2}#s9-bmw-page .s9sel-card span{display:block;font-size:11.5px;color:#6b7280;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      +'@media(max-width:600px){#s9-bmw-page .s9sel-grid{grid-template-columns:repeat(2,1fr)}}';
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
    var groups=[]; SERIES.forEach(function(s){ if(groups.indexOf(s.grp)<0) groups.push(s.grp); });
    var h='<div class="s9sel"><h2>BMW 차종 선택</h2><p class="s9sel-sub">시리즈를 고르면 세대·모델별 정비제원(소모품 · 오일·용량 · 작업시간·매뉴얼 · 트러블노트 · 작업영상)으로 이동합니다.</p>';
    groups.forEach(function(g){ h+='<h3>'+g+'</h3><div class="s9sel-grid">'+SERIES.filter(function(s){ return s.grp===g; }).map(function(s){ return '<a class="s9sel-card" href="'+base+'?series='+s.key+'"><b>'+s.name+'</b><span>'+s.sub+'</span></a>'; }).join('')+'</div>'; });
    root.innerHTML=h+'</div>';
    return;
  }

  // ── 시리즈 번들 불러오기 ──
  var cfg=BY[key];
  root.id='s9-bmw-'+cfg.n+'-series-page';          // 번들이 찾는 루트 id (data-token 은 같은 요소에 그대로 남음)
  root.setAttribute('data-series', key);
  var link=document.createElement('link'); link.rel='stylesheet'; link.href=CDN+key+'.css'; document.head.appendChild(link);
  var sc=document.createElement('script'); sc.src=CDN+key+'.js'; sc.async=false;
  sc.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">정비제원 페이지를 불러오지 못했습니다 ('+key+'). 잠시 후 다시 시도해 주세요.</div>'; };
  (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(sc, cs?cs.nextSibling:null);
})();
