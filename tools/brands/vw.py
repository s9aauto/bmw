"""폭스바겐(vw) 브랜드 규칙 — tools/build_brand.py 가 BMW 4series 틀에 끼워 넣는 값과 코드 조각 (2026-12-29).

여기 있는 것은 '폭스바겐이라서 BMW 와 다른 부분'뿐이다. 회원제·열람권·로그인·잠금 같은 공통 기능은 pages/4series.js 에 있다.
폭스바겐 규칙의 출처는 s9aauto/vw 의 2026-12-16 분리본(원본 vw_*_supabase_token_261123_acbat_v4.html) — 동작을 그대로 옮겼고, 달라진 점은 아래 '옮기며 바꾼 것'에 적는다.

옮기며 바꾼 것
 1. 소모품 탭에 넣는 변속기 오일 행의 분류명을 틀과 같은 '자동변속기 오일'로 (예전 '자동변속기오일')
 2. 오일·용량 탭의 '배터리 용량' 줄 이름은 틀의 표준인 '배터리 (12V)' (폭스바겐 데이터의 이 줄은 전기차도 12V 보조 배터리)
 3. 가격표 버튼 자리는 틀과 같이 작업시간·매뉴얼 탭의 표준시간 옆 (예전에는 오일·용량 탭) — 4시리즈에서 정한 공통 사항
 4. 수정요청 문구의 차량 표기 순서가 틀과 같음 ('VW Golf 2.0 TDI MK7 CRBC' — 예전 'VW Golf MK7 2.0 TDI CRBC')
 5. 예전 번들의 '회원 토큰 자리표시자 감지'·'없는 연료 버튼 숨김'은 틀의 방식(구독자 키·S9 로그인 / 있는 연료만 버튼 생성)을 따름
"""

KEY = "vw"                    # 카탈로그 브랜드 키 = 시리즈 키 접두어 (vw_golf …)
VERSION_KEY = "vw"            # s9_page_versions 의 key · 저장소 이름(s9aauto/vw)
SHORT = "VW"                  # 제목·수정요청에 붙는 브랜드 표기
KR = "폭스바겐"
EYEBROW = "VOLKSWAGEN"
PAGE_CLASS = "s9-vw-page"
SELECT_LABEL = "폭스바겐 차종 선택"
SELECT_URL_JS = '(window.__s9SelectUrl ? window.__s9SelectUrl() : "https://s9a.co.kr/vw_select")'
ITEM_BASE = "https://s9a.co.kr/vw_item/?idx="
ITEM_PATH = "vw_item"
PRICE_BRAND = "vw"
SUMMARY_LABEL = "차종"
FIX_PLACEHOLDER = "예: 4.7L 또는 VW 507 00 5W-30"
CONTRIB_SRC = "공식 매뉴얼(ElsaPro·ODIS 등)"
CONTRIB_MEMO = "예: 4MOTION 포함 · 서브프레임 내림 · ElsaPro 작업 기준"
TRANSFER_SUB = "VAT 포함"
# 작업명에서 배지로 뽑을 규격 표기 — 폭스바겐은 아래 extra() 가 s9JobDisp 를 통째로 예전 폭스바겐 규칙으로 바꾸므로 쓰이지 않음(틀 치환 자리만 채움)
JOB_CODE_RE = r"DQ\d{3}|AL\d{3,4}|AQ\d{3}"
# 고장수리 작업시간을 차종에 붙일 때 모델명에서 떼는 말
MATCH_ENG_BASE = "var base=mt.replace('4motion','').replace('r-line','').replace(/\\s+/g,' ').trim();"


def series_kr(m):
    return f"{KR} {m['kr']}"


def labels_js(m):
    return f"""    // 고성능 모델 판별 — 폭스바겐은 가격·작업시간 분기에 쓰지 않음 (변속기 형식은 오일·용량 탭의 변속기 규격에서 읽음)
    var S9_M_RE = /\\b(R32|GTI|GTD)\\b/;
    var S9_HYD_PS = {m['hyd']};   // 유압식 파워스티어링 세대가 확정되면 세대 키 추가 → 소모품에 파워스티어링 오일 표시
    function s9IsM(v){{ return false; }}
    var S9_LABEL = '{m['label']}';              // 통합검색 제목 ('VW Golf 통합검색' · 'VW CC·Arteon 통합검색')
    var S9_MODEL_FALLBACK = '{m['fallback']}';  // 세대 제목을 못 읽을 때의 차명
    // 차명은 세대 제목('Golf (Mk7)' → 'Golf')에서 뽑는다 — CC·Arteon, The Beetle·New Beetle 처럼 세대마다 차명이 달라도 맞게 나온다
    function s9GenLabel(g){{ var t=String((g&&g.title)||'').replace(/\\s*\\(.*$/,'').trim(); return t||S9_MODEL_FALLBACK; }}
    function s9GenByKey(k){{ var gs=(DATA&&DATA.generations)||[]; for(var i=0;i<gs.length;i++){{ if(gs[i].generation_key===k) return gs[i]; }} return null; }}
    function s9CarModel(v){{ return (s9GenLabel(s9GenByKey(v&&v.generation_key))+' '+String((v&&v.model_type)||'').trim()).trim(); }}   // 'Golf 2.0 TDI' — 제목·수정요청·AI 검색에 쓰는 차량 이름
    function s9Model(mt){{ return String(mt||'').trim(); }}
    function s9GenTitle(g){{ return ('{SHORT} '+String((g&&g.title)||'')).trim(); }}"""


TRANS_JS = r"""    // ── 변속기 표기 · 구동방식 — 오일·용량 탭의 '자동변속기 오일' 행(spec)에서 뽑는다 (작업명 배지 · 기본제원 공용) ──
    function s9TransSpec(v){ var fl=(v&&v.fluids)||[]; for(var i=0;i<fl.length;i++){ if(/변속기/.test(fl[i].system||'')) return (fl[i].spec||''); } return ''; }
    function s9TransTag(v){ var t=s9TransSpec(v); if(!t) return '';
      var code=(t.match(/\b(DQ\d{3}[A-Z0-9-]*|DL\d{3}[A-Z0-9-]*|AL\d{3,4}|AQ\d{3}|0[89][A-Z]\b|09[A-Z]\b)/i)||[''])[0].toUpperCase();
      var n=(t.match(/(\d)\s*(?:단|-?\s?speed)/i)||[])[1]||'';
      var kind=/DSG|DKG|듀얼|Dual/i.test(t)?'DSG':(/수동|Manual/i.test(t)?'수동':(/자동|Auto|Tiptronic|팁트로닉/i.test(t)?'자동':''));
      var wet=/Wet|습식/i.test(t)?' 습식':(/Dry|건식/i.test(t)?' 건식':'');
      return [kind+(n?' '+n+'단':'')+wet, code].filter(Boolean).join(' · ').trim(); }
    // 구동방식: 4MOTION·R32·R 모델명 또는 오일·용량의 트랜스퍼·할덱스·앞 디퍼런셜 행(사륜 모델에만 있음)으로 판별
    function s9IsAwd(v){ var mt=String((v&&v.model_type)||''); if(/4\s*motion|\bR32\b|^R\b|4x4/i.test(mt)) return true;
      var fl=(v&&v.fluids)||[]; for(var i=0;i<fl.length;i++){ if(/트랜스퍼|할덱스|디퍼런셜 오일 \(앞\)/.test(fl[i].system||'')) return true; } return false; }
    function s9DriveLabel(v){ return s9IsAwd(v)?'사륜구동 (4MOTION)':'전륜구동 (FF)'; }
    function s9FixAutoTrans(){
      // 자동변속기 작업명을 짧게('자동변속기 오일 교환') 하고, 변속기 형식(DSG 6단 습식 · DQ250 등)은 배지로. 원래 이름은 툴팁·job_name_full 에 보존. 표준시간은 DB 값 그대로.
      try{
        for(var k in DATA.variants){ var v=DATA.variants[k]; var L=v.labor||[]; var tag=s9TransTag(v);
          for(var i=0;i<L.length;i++){ var l=L[i];
            if(l.job_category!=='자동변속기' && l.job_category!=='자동변속기 오일' && l.job_category!=='AT') continue;
            var nm=(l.job_name||''); if(nm==='자동변속기 오일 교환') continue;
            l.job_name_full=nm; l.job_name='자동변속기 오일 교환'; l.job_tag=tag||nm.replace(/\s*교환\/점검$/,'');
          }
        }
      }catch(e){ console.warn('[S9] 자동변속기 작업명 보정 실패', e); }
    }
"""

CONSUMABLES_JS = r"""    function s9AddFluidConsumables(){
      try{
        function pno(s){ var m=(s||'').match(/부품번호\s*([0-9A-Z][0-9A-Z ]{5,}[0-9A-Z])(?![0-9A-Za-z])/); return m?m[1].trim():''; } // G052182A 같은 영문 포함 품번
        function grade(f){ var m=((f.fluid_name||'')+' '+(f.spec||'')).match(/OSP|G\s?[1-5]/i); return m?m[0].replace(/\s/g,''):''; }
        var HYD_PS=S9_HYD_PS; // 유압식 PS 세대만 파워스티어링 오일 포함
        for(var k in DATA.variants){ var v=DATA.variants[k]; var fl=v.fluids||[]; var add=[];
          function find(re){ for(var i=0;i<fl.length;i++){ if(re.test(fl[i].system||'')) return fl[i]; } return null; }
          var eo=find(/엔진오일/);
          if(eo && eo.spec){ add.push({part_category:'엔진오일', part_name:'권장규격 ('+eo.spec+(eo.viscosity?(' '+eo.viscosity):'')+')', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          fl.forEach(function(f){ if(!/디퍼런셜/.test(f.system||'')) return; if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보/.test(f.service_note||'')) return;
            var rear=/뒤|리어|rear/i.test(f.system||''); var g=grade(f);
            add.push({part_category:'디퍼런셜', part_name:(rear?'리어':'프론트')+' 디퍼런셜 오일'+(g?(' ('+g+')'):''), position:null, oem_part_no:pno(f.service_note), aftermarket_part_no:'', buy_url:''}); });
          var at=find(/변속기/); // 자동변속기 오일(DSG·ATF) — 오일·용량 데이터에서 자동 생성
          if(at && at.fluid_name && at.fluid_name!=='-'){ add.push({part_category:'자동변속기 오일', part_name:at.fluid_name+(at.spec?(' · '+at.spec):''), position:null, oem_part_no:pno(at.service_note), aftermarket_part_no:'', buy_url:''}); }
          var hx=find(/할덱스/); // 4MOTION 사륜 커플링(할덱스) 오일
          if(hx && hx.fluid_name){ add.push({part_category:'할덱스 커플링 오일', part_name:hx.fluid_name+(hx.spec?(' · '+hx.spec):''), position:null, oem_part_no:pno(hx.service_note), aftermarket_part_no:'', buy_url:''}); }
          var tc=find(/트랜스퍼/);
          if(tc && tc.fluid_name && tc.fluid_name!=='-' && !/미적용|미확보/.test(tc.service_note||'')){
            add.push({part_category:'트랜스퍼케이스 오일', part_name:tc.fluid_name, position:null, oem_part_no:pno(tc.service_note), aftermarket_part_no:'', buy_url:''}); }
          add.push({part_category:'브레이크액', part_name:'브레이크액 DOT 4', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''});
          if(HYD_PS[v.generation_key]){ add.push({part_category:'파워스티어링 오일', part_name:'파워스티어링 오일 (CHF 11S)', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          var cl=find(/냉각수/);
          if(cl){ var cnm=(cl.fluid_name&&cl.fluid_name!=='-')?cl.fluid_name:(cl.spec||''); if(cnm==='부동액/냉각수') cnm=(cl.spec||'');
            add.push({part_category:'냉각수', part_name:'냉각수'+(cnm?(' ('+cnm+')'):''), position:null, oem_part_no:pno(cl.service_note), aftermarket_part_no:'', buy_url:''}); }
          if(add.length){ var merged=(v.consumables||[]).concat(add);
            var ORD={'엔진오일':0,'에어컨,히터 필터':1,'에어컨, 히터 필터':1,'연료필터':2,'프론트 브레이크':3,'리어 브레이크':4,'디퍼런셜':5,'자동변속기 오일':6,'트랜스퍼케이스 오일':7,'할덱스 커플링 오일':8,'브레이크액':9,'파워스티어링 오일':10,'냉각수':11}; // 문서 표준 순서
            v.consumables = merged.map(function(c,idx){var o=ORD[c.part_category]; return {c:c,i:idx,o:(o==null?10:o)};}).sort(function(a,b){return (a.o-b.o)||(a.i-b.i);}).map(function(x){return x.c;}); }
        }
      }catch(e){ console.warn('[S9] 소모품 추가 실패', e); }
    }
"""

# 내장 가격표의 변속기·DSG·디퍼런셜·트랜스퍼 줄 (엔진오일·냉각수·에어컨·배터리는 BMW 틀과 같은 표 — 예전 폭스바겐 번들의 표와 같음)
# 서버 가격표('S9 가격표 관리자' 브랜드 vw)가 있으면 그것이 이 내장표를 덮어쓴다.
PRICE_TDT = """      trans:[],   // 토크컨버터 AT·DQ200·DQ381·DQ500 가격 미확정 — 확정되면 dsg 와 같은 형식으로 추가
      // DSG 오일 교환 — 광명점 견적서 기준 (2026-11) · 공급가 + 부가세 10% = 합계 (견적서 합계 410,850원과 동일)
      dsg:{
        DQ250:{ label:'DQ250 · 6단 습식 듀얼클러치', time:1.5, vat:0.1, basis:'광명점 견적 기준', date:'2026-11', branch:{gm:true, gj:false},
          lines:[
            {kind:'part',  no:'02E305051C', name:'DSG 습식 6단 필터키트 (미션필터)', qty:1, unit:25000},
            {kind:'labor', name:'DSG 습식 필터 교환', price:50000},
            {kind:'part',  no:'G052182A2',  name:'DSG 습식 6단 미션플루이드 FFL2', qty:6, unit:25000, uom:'L'},
            {kind:'labor', no:'S9DSG6', name:'DSG 습식 6단 미션오일 교환 (필터·레벨링)', time:1.5, price:148500} ] }
      },
      diff:{ oils:{G1:46000,G2:46000,G3:55000,G4:99000,G5:46000,OSP:45000}, front:60000, rear:50000, vat:1.1 },   // 폭스바겐 화면에서는 쓰지 않음(디퍼런셜·트랜스퍼·할덱스 가격 미확정 → 준비중)
      transfer:{ oil:45000, labor:70000, total:126500 },
"""

PRICE_MATCH_JS = r"""    function s9PriceMatch(v,f){
      var sys=(f.system||'');
      if(/엔진오일/.test(sys)){ var cap=parseFloat(f.capacity); if(!cap) return null;
        return {type:'engine', cap:cap, liter:Math.max(3,Math.min(12,Math.ceil(cap)))}; }
      if(/냉각수/.test(sys)) return {type:'coolant'};
      // 변속기: 가격표(S9_PRICE.dsg)에 코드가 있는 변속기만(지금은 DQ250 6단 습식 DSG) · 그 외 변속기 · 트랜스퍼(앵글기어) · 할덱스 · 디퍼런셜은 미확정 → '준비중'
      if(/변속기/.test(sys)){ var dk=s9GearKey(f); if(dk && S9_PRICE.dsg && S9_PRICE.dsg[dk] && (S9_PRICE.dsg[dk].lines||[]).length) return {type:'dsg', code:dk, item:S9_PRICE.dsg[dk], fam:dk}; return null; }
      if(/트랜스퍼|할덱스|디퍼런셜/.test(sys)) return null;
      if(/에어컨|냉매/.test(sys)){ var fnm=(f.fluid_name||''); if(/744|CO2|CO₂/i.test(fnm)) return null; // R744(CO₂) 히트펌프 — R134a/R1234yf 단가 적용 불가 → 준비중
        var gas=/134a/i.test(fnm)?'R134a':(/1234/i.test(fnm)?'1234yf':''); return {type:'ac', gas:gas, cap:parseFloat(f.capacity)||0}; } // 냉매 종류 미기재 시 1234yf 로 단정하지 않음
      if(/배터리/.test(sys)){ if(/고전압|HV|고압/i.test(sys)||/kwh/i.test(f.unit||'')) return null;   // 고전압 배터리(kWh)는 12V 가격표 대상 아님
        return {type:'battery', cap:parseFloat(f.capacity)||0, model:s9BatteryModel(f)}; } // 행에 적힌 로케트 모델명 우선
      return null;
    }
    // 변속기 코드 판별 — spec/비고의 코드(DQ250·DQ200·DQ381·DQ500·09G·AL1000·AQ250…) 중 가격표(S9_PRICE.dsg)에 있는 것.
    //      코드 표기가 없는 '6단 DSG' 는 DQ250(6단 DSG 는 습식 DQ250 한 종류뿐) 으로 봄
    function s9GearKey(f){ var fn=(f.fluid_name||''), sp=(f.spec||''), nt=(f.service_note||''), t=fn+' '+sp, P=S9_PRICE.dsg||{};
      var m, re=/\b(DQ\s*-?\s*\d{3}|DL\s*-?\s*\d{3}|AL\s*-?\s*\d{3,4}|AQ\s*-?\s*\d{3}|09[A-Z]|0[A-Z]{2})\b/gi, src=sp+' '+nt;
      while((m=re.exec(src))){ var code=m[1].replace(/[\s-]/g,'').toUpperCase(); if(P[code]) return code; }
      if(P.DQ250 && /DSG|듀얼\s*클러치/i.test(t) && /(^|[^0-9])6\s*(-?\s*speed\s*)?DSG|6\s*단\s*(습식\s*)?(DSG|듀얼)/i.test(t)) return 'DQ250';
      return null; }
    // 배터리 행(오일명/규격)에서 로케트 모델명 추출 — AGM60/70/80/95/105 · DIN GB5xxxx(품명은 숫자만)
    function s9BatteryModel(f){ var t=(f.fluid_name||'')+' '+(f.spec||''); var m=/AGM\s*-?\s*(92\s*-?\s*95|60|70|80|95|105)\b/i.exec(t); if(m) return 'AGM'+m[1].replace(/^92\s*-?\s*/,'');
      var g=/\bGB\s*-?\s*(5\d{4}|6\d{4})\b/i.exec(t); if(g) return g[1]; return null; }
"""

# 제원표: BMW 틀의 마지막 줄(['엔진형식',…],['기통',…],['연식',…]) 자리에 들어감
SPEC_ROWS_TAIL = """          ['엔진형식',v.engine_type],['기통',v.cylinders],['최고출력',v.power],
          ['변속기',s9TransSpec(v)],['구동방식',v.fuel==='Electric'?'':s9DriveLabel(v)],
          ['연식',v.model_year]].filter(r=>r[1]);"""

# 작업명 표시 — 구동계 오일 작업명을 짧게, 원래 이름(영문 부품명 등)은 배지·툴팁에 (예전 폭스바겐 번들 그대로)
JOB_DISP_JS = r"""    function s9JobDisp(l){ var nm=l.job_name||''; var cat=l.job_category||''; var tag=l.job_tag||''; var full=l.job_name_full||nm;
      if(!l.job_tag && /교환/.test(nm)){
        var short_=nm.replace(/\s*교환\/점검$/,'');
        if(/트랜스퍼/.test(cat)){ nm='트랜스퍼 케이스 오일 교환'; tag=short_; }
        else if(/할덱스/.test(cat)){ nm='할덱스 커플링 오일 교환'; tag=short_; }
        else if(/디퍼런셜/.test(cat)){ nm=(/리어|뒤/.test(short_)?'뒤 ':(/프론트|앞/.test(short_)?'앞 ':''))+'디퍼런셜 오일 교환'; tag=short_.replace(/\s*(리어|프론트|앞|뒤)?\s*디퍼런셜 오일$/,''); }
        if(tag===nm) tag=''; }
      return esc(nm)+(tag?'<span class="s9-opcode" title="'+esc(full)+'">'+esc(tag)+'</span>':''); }
"""

AT_RENAME_LINE = "            if(l.job_category==='자동변속기'){ var m=(l.job_name||'').match(/^자동변속기\\s*오일\\s*교환\\s*(?:\\((.+?)\\))?\\s*$/); if(m) l.job_name=(m[1]?m[1]:'자동변속기 오일')+' 교환/점검'; }"

GEN_PARAM_JS = """      // ?gen=mk7 / #gen=mk7 처럼 세대코드(또는 세대키)로 처음 보일 세대 지정 — 세대별 링크 연결용 (예전 폭스바겐 번들 그대로)
      var s9Want=''; try{ var s9m=(location.search+'&'+String(location.hash||'').replace('#','&')).match(/[?&]gen=([A-Za-z0-9_]+)/); s9Want=s9m?s9m[1].toLowerCase():''; }catch(e){}
      var s9Hit=s9Want ? DATA.generations.find(function(g){ return g.generation_key===s9Want || g.generation_key===S9_CATALOG.series+'_'+s9Want; }) : null;
      state.gen = (s9Hit||DATA.generations[0]).generation_key;"""


def extra(p, m):
    """틀에 없는 폭스바겐 전용 보정 (build_brand.py 가 공통 치환 뒤에 부른다)."""
    S = SHORT
    # ── 차량 이름: 'VW <세대 차명> <모델>' (예전 carName) — 틀은 모델명만 받는 s9Model(mt) 을 쓰므로, 차종 객체를 받는 s9CarModel(v) 로 바꾼다 ──
    p.rep(f"('{S} '+s9Model(DATA.variants[state.vk].model_type||'')).length>18", "(DATA.variants[state.vk].model_type||'').length>14", 1, "긴 제목 판정(예전 폭스바겐 기준)")
    p.rep("s9Model((v&&v.model_type)||'')", "s9CarModel(v)", 6, "s9Model((v&&v.model_type)||'')")
    p.rep("s9Model(v.model_type||'')", "s9CarModel(v)", 1, "s9Model(v.model_type||'')")
    p.rep("s9Model(v.model_type)", "s9CarModel(v)", 4, "s9Model(v.model_type)")
    p.rep("${esc(s9Model(h.model))}", "${esc(s9CarModel({generation_key:h.gen, model_type:h.model}))}", 1, "통합검색 결과의 차량 이름")
    if p.s.count("s9Model(") != 1:
        p.die(f"s9Model( 호출이 남음: {p.s.count('s9Model(') - 1}곳")
    # ── 목록 화면의 머리말·요약·사진 아래 차명: 세대에 따라 바뀜 (CC ↔ Arteon, The Beetle ↔ New Beetle) ──
    p.rep(f"$('s9Eyebrow').textContent = '{m['html_eyebrow']}';",
          f"$('s9Eyebrow').textContent = '{EYEBROW} · '+(state.view==='search' ? S9_LABEL : s9GenLabel(g)).toUpperCase()+' · KR';", 1, "eyebrow(목록) 세대별")
    p.rep(f"summaryItem('{SUMMARY_LABEL}','{m['label']}')", f"summaryItem('{SUMMARY_LABEL}',s9GenLabel(g))", 1, "요약 차종(세대별)")
    p.rep('<div class=\\"s9-car-cap\\" style=\\"letter-spacing:.12em\\">', '<div class=\\"s9-car-cap\\" id=\\"s9CarModel\\" style=\\"letter-spacing:.12em\\">', 1, "사진 아래 차명 자리")
    p.rep("      const codeEl=$('s9CarCode'); if(codeEl) codeEl.textContent = (genOf(imgGen).codes.split(' / ')[0]||'');\n",
          "      const codeEl=$('s9CarCode'); if(codeEl) codeEl.textContent = (genOf(imgGen).codes.split(' / ')[0]||'');\n"
          "      const capEl=$('s9CarModel'); if(capEl) capEl.textContent = s9GenLabel(genOf(imgGen)).toUpperCase();\n", 1, "사진 아래 차명(세대별)")
    # ── 처음 보일 세대: ?gen= ──
    p.rep("      state.gen = DATA.generations[0].generation_key;", GEN_PARAM_JS, 1, "처음 세대(?gen=)")
    # ── 작업시간 탭: 할덱스도 기어오일 묶음 · 분류 순서 · 작업명 표시 · 매뉴얼 연결 · 빈 목록 문구 ──
    p.rep("c.indexOf('트랜스퍼')>=0||c.indexOf('기어')>=0)return '기어오일';", "c.indexOf('트랜스퍼')>=0||c.indexOf('할덱스')>=0||c.indexOf('기어')>=0)return '기어오일';", 1, "할덱스 → 기어오일")
    p.rep("if(la!==lb)return la-lb;return a.localeCompare(b,'ko');});}",
          "if(la!==lb)return la-lb;var FO=['엔진오일','에어컨,히터 필터','연료필터','프론트 브레이크','리어 브레이크','디퍼런셜','자동변속기','트랜스퍼 케이스','할덱스 커플링 오일'];var fa=FO.indexOf(a),fb=FO.indexOf(b);if(fa<0)fa=99;if(fb<0)fb=99;if(fa!==fb)return fa-fb;return a.localeCompare(b,'ko');});}",
          1, "소모품 작업 분류 순서")
    p.between("    function s9JobDisp(l){", "    function s9LaborExtrasCell(v,l){", JOB_DISP_JS, "s9JobDisp")
    p.rep("'디퍼런셜 오일 (뒤)':'rear_diff','리어 디퍼런셜':'rear_diff','디퍼런셜':'rear_diff',", "'디퍼런셜 오일 (뒤)':'rear_diff','리어 디퍼런셜':'rear_diff',", 1,
          "앞/뒤를 구분하지 않는 '디퍼런셜' 분류는 매뉴얼 키를 고정하지 않음(작업명으로 맞춤)")
    p.rep("'작업시간(고장수리) 데이터를 불러오지 못했습니다. 잠시 후 새로고침(Ctrl+F5) 해주세요.':'검색 결과가 없습니다.')+'</td></tr>';",
          "'작업시간(고장수리) 데이터를 불러오지 못했습니다. 잠시 후 새로고침(Ctrl+F5) 해주세요.':(nq?'검색 결과가 없습니다.':'소모품 작업시간 데이터는 준비 중입니다.'))+'</td></tr>';", 1, "작업시간 빈 목록 문구")
    # 틀의 '레거시 분류 정규화'는 BMW 옛 작업명('자동변속기 오일 교환 (GA8HP)')을 '<형식> 교환/점검'으로 바꾼다. 폭스바겐은 DB 작업명을 예전 규칙(s9FixAutoTrans)대로만 다루도록 그 한 줄을 뺀다
    p.rep(AT_RENAME_LINE + "\n", "", 1, "BMW 옛 변속기 작업명 변환")
    # ── 가격표 창: 엔진오일 12L 초과 안내 · DSG 제목 · 냉매 종류 미확인 · 배터리 행의 로케트 모델명 ──
    p.rep("head='엔진오일'; sub='필요 용량 '+mt.cap+'L · '+L+'L 기준가';", "head='엔진오일'; sub='필요 용량 '+mt.cap+'L · '+L+'L 기준가'+(mt.cap>12?' (가격표 최대 12L — 초과분은 매장 문의)':'');", 1, "엔진오일 12L 초과 안내")
    p.rep("dual=true; head='자동변속기 오일'; sub=esc(dd.label||mt.code)", "dual=true; head=(/^D[QL]\\d/i.test(mt.code||'')?'DSG 오일 교환':'자동변속기 오일'); sub=esc(dd.label||mt.code)", 1, "DSG 가격표 제목")
    p.rep("      } else if(mt.type==='ac'){ var rate=P.ac[mt.gas]",
          "      } else if(mt.type==='ac' && !mt.gas){ head='에어컨 냉매'; sub='냉매 종류 미확인 — 차량 라벨 확인';   // 종류 미기재 → 두 단가 모두 안내\n"
          "        pane=function(){ return tbl([['R134a (100g당)',P.ac['R134a']],['R1234yf (100g당)',P.ac['1234yf']],['장비 사용',P.ac.equip]],null); };\n"
          "      } else if(mt.type==='ac'){ var rate=P.ac[mt.gas]", 1, "냉매 종류 미확인")
    p.rep("} else if(mt.type==='battery'){ dual=true; head='배터리'; var mName=s9AgmFor(mt.cap);\n"
          "        sub = mName ? ('차량 사양 '+mt.cap+'Ah → '+mName+' 적용') : '전체 가격 (광명점/광주점)';",
          "} else if(mt.type==='battery'){ dual=true; head='배터리'; var listed=mt.model && P.battery.all.some(function(r){ return r[0]===mt.model; }); var mName=listed?mt.model:s9AgmFor(mt.cap);\n"
          "        sub = listed ? ('로케트 '+mName+' 적용'+(mt.cap?(' · '+mt.cap+'Ah'):'')) : (mName ? ('차량 사양 '+mt.cap+'Ah → '+mName+' 적용') : '전체 가격 (광명점/광주점)');",
          1, "배터리 로케트 모델명")


def st_label_js(models):
    names = ",".join(f"'{m['series']}':'{m['kr']}'" for m in models)
    return ("    var S9_ST_NAMES={" + names + "};\n"
            "    function s9StLabel(series){ var s=String(series||''); return S9_ST_NAMES[s]||s.replace(/^[a-z]+_/,'').replace(/_/g,' ').toUpperCase(); }")
