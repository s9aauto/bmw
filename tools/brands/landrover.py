"""랜드로버(landrover) 브랜드 규칙 — tools/build_brand.py 가 BMW 4series 틀에 끼워 넣는 값과 코드 조각 (2026-12-29).

여기 있는 것은 '랜드로버라서 BMW 와 다른 부분'뿐이다. 회원제·열람권·로그인·잠금 같은 공통 기능은 pages/4series.js 에 있다.
랜드로버 규칙의 출처는 s9aauto/landrover 의 2026-12-17 분리본(원본 landrover_*_supabase_token_261209_v6.html) — 동작을 그대로 옮겼고, 달라진 점은 아래 '옮기며 바꾼 것'에 적는다.

옮기며 바꾼 것
 1. 사이드바·머리말의 세대 이름이 DB 의 세대 제목을 따름 (예전에는 차종 이름 하나로 고정: 'Discovery' → 'Discovery 5'·'Discovery 4'·'Discovery 3', 'Freelander 2', 'Discovery Sport F/L')
 2. 소모품 탭에 넣는 변속기 오일 행의 분류명을 틀과 같은 '자동변속기 오일'로 (예전 '자동변속기오일')
 3. 전기차(연료 Electric)는 제원표의 '엔진형식' 줄 이름을 '배터리·모터'로 (벤츠와 같은 규칙)
 4. 변속기 오일 가격표는 'S9 가격표 관리자'(브랜드 landrover)에 등록한 코드가 있으면 그것을 먼저 씀 (틀의 규칙 · 등록 전에는 예전처럼 '준비중')
 5. 오일·용량 탭의 '배터리 용량' 줄 이름: 12V 배터리는 틀의 표준인 '배터리 (12V)', 고전압 배터리(kWh)는 '고전압 배터리' (build_brand.py 공통 규칙)
 6. 목록의 출력 칸 둘째 줄 표기(괄호 보조 표기)는 예전 그대로 옮김 — 클래스 이름만 s9-pw2 로 (틀의 구독 관련 클래스와 겹치지 않게)
"""

KEY = "landrover"             # 카탈로그 브랜드 키 = 시리즈 키 접두어 (landrover_rr …)
VERSION_KEY = "landrover"     # s9_page_versions 의 key · 저장소 이름(s9aauto/landrover)
SHORT = "Land Rover"          # 제목·수정요청에 붙는 브랜드 표기
KR = "랜드로버"
EYEBROW = "LAND ROVER"
PAGE_CLASS = "s9-landrover-page"
SELECT_LABEL = "랜드로버 차종 선택"
SELECT_URL_JS = '(window.__s9SelectUrl ? window.__s9SelectUrl() : "https://s9a.co.kr/landrover_select")'
ITEM_BASE = "https://s9a.co.kr/landrover_item/?idx="
ITEM_PATH = "landrover_item"
PRICE_BRAND = "landrover"
SUMMARY_LABEL = "차종"
FIX_PLACEHOLDER = "예: 6.0L 또는 STJLR.03.5003 5W-30"
CONTRIB_SRC = "공식 매뉴얼(TOPIx 등)"
CONTRIB_MEMO = "예: 에어 서스펜션 포함 · 서브프레임 내림 · TOPIx 작업 기준"
TRANSFER_SUB = "VAT 포함"
# 작업명에서 배지로 뽑을 규격 표기 (정규식 본문, i 플래그) — 예전 S9_SPEC_RE 와 같음
JOB_CODE_RE = r"STJLR\.\d{2}\.\d{4}|Shell\s?L12108|ZF\s?Lifeguard\s?\d|Shell\s?M1375\.4|AW-?1\b|WSS-M2C\d{3}-?[A-Z]?"
# 고장수리 작업시간을 차종에 붙일 때 모델명에서 떼는 말
MATCH_ENG_BASE = "var base=mt.replace(/\\b(awd|4wd|mhev|phev)\\b/g,'').replace(/해치백|세단|쿠페|카브리올레|f\\/l/g,'').replace(/\\s+/g,' ').trim();"


def series_kr(m):
    return f"{KR} {m['kr']}"


def labels_js(m):
    return f"""    // 고성능(SV·SVR) 모델 판별 — 랜드로버는 가격·작업시간 분기에 쓰지 않음 (변속기 계열은 오일·용량 탭의 변속기 규격에서 읽음)
    var S9_M_RE = /\\bSVR?\\b|SVAutobiography/i;
    var S9_HYD_PS = {m['hyd']};   // 유압식 파워스티어링 세대 → 소모품에 파워스티어링 오일 표시 (전동식 EPAS 세대는 제외)
    function s9IsM(v){{ return !!v && S9_M_RE.test(v.model_type||''); }}
    var S9_LABEL = '{m['label']}';
    var S9_DRIVE_DEFAULT = '{m['drive']}';   // 랜드로버는 전 모델 사륜구동 (기본제원 '구동방식')
    function s9Model(mt){{ return String(mt||'').trim(); }}              // 랜드로버 모델명은 그대로 씀 ('Range Rover P400' · 'D300 AWD')
    function s9GenLabel(g){{ var t=String((g&&g.title)||'').replace(/\\s*\\(.*\\)\\s*$/,'').trim(); return t||S9_LABEL; }}       // 'Discovery 5 (L462)' → 'Discovery 5'
    function s9GenTitle(g){{ return ('{SHORT} '+String((g&&g.title)||'')).trim(); }}"""


TRANS_JS = r"""    // 오일·용량 탭의 '변속기' 행(spec)에서 랜드로버 변속기 계열을 뽑는다 → 작업명 보정 · 가격표 매칭 · 제원표 공용
    function s9TransSpec(v){ var fl=(v&&v.fluids)||[];
      for(var i=0;i<fl.length;i++){ if(/변속기/.test(fl[i].system||'')) return (fl[i].spec||''); } return ''; }
    function s9TransFamily(v){ var t=s9TransSpec(v); if(!t) return '';
      var m=t.match(/(\d)\s*HP\s*\d{2}/i); if(m) return 'ZF-'+m[1]+'HP';          // 'ZF 8HP70 (8단 자동)' → ZF-8HP
      if(/\dP75|PHEV/i.test(t)) return 'ZF-8HP';                                    // PHEV 8P75PH 도 8HP 계열
      if(/AWF\s*-?21|Aisin/i.test(t)) return 'AISIN-AWF21';
      if(/JF506|Jatco/i.test(t)) return 'JATCO-JF506E';
      if(/5L40/i.test(t)) return 'GM-5L40E';
      if(/수동|Manual/i.test(t)) return 'MANUAL';
      return ''; }
    var S9_TRANS_LABEL={'ZF-8HP':'ZF 8HP 8단 자동','ZF-9HP':'ZF 9HP 9단 자동','ZF-6HP':'ZF 6HP 6단 자동','ZF-5HP':'ZF 5HP 5단 자동','AISIN-AWF21':'Aisin AWF21 6단 자동','JATCO-JF506E':'Jatco JF506E 5단 자동','GM-5L40E':'GM 5L40-E 5단 자동','MANUAL':'수동변속기'};   // 화면 표기용
    function s9TransModel(v){ var m=s9TransSpec(v).match(/(\d(?:HP|P)\d{2}[A-Z]*|AWF\s*-?21|JF506E?|5L40-?E)/i); return m?m[1].replace(/\s+/g,''):''; }   // 형식번호 (8HP70 · 9HP48 · AWF21 …)
    function s9TransBadge(v){ var fam=s9TransFamily(v), mdl=s9TransModel(v); if(!fam) return '';
      var mk=/^ZF/.test(fam)?'ZF ':/^AISIN/.test(fam)?'Aisin ':/^JATCO/.test(fam)?'Jatco ':/^GM/.test(fam)?'GM ':'';
      return mdl?(mk+mdl):(S9_TRANS_LABEL[fam]||fam); }
    var S9_SPEC_RE=/STJLR\.\d{2}\.\d{4}|Shell\s?L12108|ZF\s?Lifeguard\s?\d|Shell\s?M1375\.4|AW-?1\b|WSS-M2C\d{3}-?[A-Z]?/i;   // 작업명에 적힌 JLR·ZF 규격 → 배지
    function s9FixAutoTrans(){
      try{
        for(var k in DATA.variants){ var v=DATA.variants[k]; var L=v.labor||[]; var fam=s9TransFamily(v); if(!fam) continue;
          for(var i=0;i<L.length;i++){ var l=L[i];
            if(l.job_category!=='자동변속기' && l.job_category!=='AT') continue;
            var nm=(l.job_name||'');
            if(/\dHP\d{2}|AWF\s*-?21|JF506|Aisin|Jatco|5L40/i.test(nm)) continue;   // 작업명에 이미 변속기 형식이 있으면 그대로 둔다
            l=L[i]=Object.assign({},l);   // 공통 작업시간 항목은 여러 모델이 같은 객체를 공유하므로 복사 후 수정 (모델별 변속기가 다를 수 있음)
            l.job_name_full=nm; var sp_=(nm.match(S9_SPEC_RE)||[''])[0]; l.job_name='자동변속기 오일 교환'; l.job_tag=s9TransBadge(v)+(sp_?' · '+sp_:'');   // 짧은 작업명 + 배지(형식·규격), 표준시간은 DB 값 그대로
          }
        }
      }catch(e){ console.warn('[S9] 자동변속기 보정 실패', e); }
    }
"""

CONSUMABLES_JS = r"""    function s9AddFluidConsumables(){
      try{
        function pno(s){ var m=(s||'').match(/부품번호\s*([A-Z]{2,4}\s?[0-9]{3,7}[A-Z]?)/i); return m?m[1].trim().toUpperCase():''; }   // 랜드로버 부품번호 (LR012345 · STC1234 …)
        function grade(f){ return (f.spec||'').trim(); }   // 랜드로버: 엑셀에 적힌 규격을 그대로 표기
        var HYD_PS=S9_HYD_PS; // 유압식 PS 세대만 파워스티어링 오일 포함
        for(var k in DATA.variants){ var v=DATA.variants[k]; var fl=v.fluids||[]; var add=[];
          var hasDiff=(v.consumables||[]).some(function(c){return c.part_category==='디퍼런셜';});
          var hasTc=(v.consumables||[]).some(function(c){return c.part_category==='트랜스퍼케이스 오일';});
          var hasCat=function(cat){ return (v.consumables||[]).some(function(c){return c.part_category===cat;}); };
          var hasSpecRow=(v.consumables||[]).some(function(c){return /^권장규격/.test(c.part_name||'');});
          function find(re){ for(var i=0;i<fl.length;i++){ if(re.test(fl[i].system||'')) return fl[i]; } return null; }
          var eo=find(/엔진오일/);
          if(eo && (eo.spec||eo.viscosity) && !hasSpecRow){ add.push({part_category:'엔진오일', part_name:'권장규격 ('+[eo.spec,eo.viscosity].filter(Boolean).join(' ')+')', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          fl.forEach(function(f){ if(hasDiff) return; if(!/디퍼런셜/.test(f.system||'')) return; if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보/.test(f.service_note||'')) return;
            var rear=/뒤|리어|rear/i.test(f.system||''); var g=grade(f);
            add.push({part_category:'디퍼런셜', part_name:(rear?'리어':'프론트')+' 디퍼런셜 오일'+(g?(' ('+g+')'):''), position:null, oem_part_no:pno(f.service_note), aftermarket_part_no:'', buy_url:''}); });
          var at=find(/자동변속기/);
          if(at && at.fluid_name && at.fluid_name!=='-' && !hasCat('자동변속기 오일') && !hasCat('자동변속기오일')){ add.push({part_category:'자동변속기 오일', part_name:at.fluid_name+(at.spec?(' · '+at.spec):''), position:null, oem_part_no:pno(at.service_note), aftermarket_part_no:'', buy_url:''}); }
          var tc=find(/트랜스퍼/);
          if(tc && !hasTc && tc.fluid_name && tc.fluid_name!=='-' && !/미적용|미확보/.test(tc.service_note||'')){
            add.push({part_category:'트랜스퍼케이스 오일', part_name:tc.fluid_name, position:null, oem_part_no:pno(tc.service_note), aftermarket_part_no:'', buy_url:''}); }
          if(!hasCat('브레이크액')) add.push({part_category:'브레이크액', part_name:'브레이크액 DOT 4 (저점도 DOT 4 · JLR 규격)', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''});
          if(HYD_PS[v.generation_key] && !hasCat('파워스티어링 오일')){ add.push({part_category:'파워스티어링 오일', part_name:'파워스티어링 오일 (유압식 · Dexron III 계열 · 규격 확인 필요)', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          var cl=find(/냉각수/);
          if(cl && !hasCat('냉각수')){ var cnm=(cl.fluid_name&&cl.fluid_name!=='-')?cl.fluid_name:(cl.spec||'');
            add.push({part_category:'냉각수', part_name:'냉각수'+(cnm?(' ('+cnm+')'):''), position:null, oem_part_no:pno(cl.service_note), aftermarket_part_no:'', buy_url:''}); }
          if(add.length){ var merged=(v.consumables||[]).concat(add);
            var ORD={'엔진오일':0,'에어컨,히터 필터':1,'에어컨, 히터 필터':1,'연료필터':2,'프론트 브레이크':3,'리어 브레이크':4,'디퍼런셜':5,'자동변속기 오일':6,'트랜스퍼케이스 오일':7,'브레이크액':8,'파워스티어링 오일':9,'냉각수':10};
            v.consumables = merged.map(function(c,idx){var o=ORD[c.part_category]; return {c:c,i:idx,o:(o==null?11:o)};}).sort(function(a,b){return (a.o-b.o)||(a.i-b.i);}).map(function(x){return x.c;}); }
        }
      }catch(e){ console.warn('[S9] 소모품 추가 실패', e); }
    }
"""

# 내장 가격표의 변속기·디퍼런셜·트랜스퍼 줄 (엔진오일·냉각수·에어컨·배터리는 BMW 틀과 같은 표 — 예전 랜드로버 번들의 표와 같음)
PRICE_TDT = """      // 랜드로버 변속기 오일 가격 — 정해지면 'S9 가격표 관리자'(브랜드 landrover)에 등록하거나 아래 형식으로 추가. 추가하면 '가격표 ▸' 버튼이 켜짐
      //   key : 'ZF-8HP' | 'ZF-9HP' | 'ZF-6HP' | 'ZF-5HP' | 'AISIN-AWF21' | 'JATCO-JF506E' | 'GM-5L40E'  (s9TransFamily 의 반환값)
      //   예) {key:'ZF-8HP',label:'ZF 8HP (Shell L12108)',price:0,note:'ATF · 필터(오일팬 일체) · 교환/레벨링',time:0,method:''}
      trans:[],
      diff:null,       // 리어 디퍼런셜 — 가격 미정(준비중)
      transfer:null,   // 트랜스퍼 케이스 — 가격 미정(준비중)
"""

PRICE_MATCH_JS = r"""    function s9PriceMatch(v,f){
      var sys=(f.system||'');
      if(/엔진오일/.test(sys)){ var cap=parseFloat(f.capacity); if(!cap) return null;
        return {type:'engine', cap:cap, liter:Math.max(3,Math.min(12,Math.ceil(cap)))}; }
      if(/냉각수/.test(sys)) return {type:'coolant'};
      if(/자동변속기/.test(sys)){ var key=s9TransFamily(v); if(!key) return null;
        var dg=s9DsgFor(key, (f.spec||'')+' '+(f.fluid_name||'')); if(dg) return {type:'dsg', code:dg.code, item:dg.item, fam:key};   // 관리자 페이지 등록 코드(견적 라인) 우선
        var it=null; var T=S9_PRICE.trans||[];
        for(var i=0;i<T.length;i++){ if(T[i].key===key){it=T[i];break;} }
        return it?{type:'trans', item:it}:null; }
      if(/트랜스퍼/.test(sys)){ if(!S9_PRICE.transfer) return null; if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보/.test(f.service_note||'')) return null; return {type:'transfer'}; }
      if(/디퍼런셜/.test(sys)){ if(!S9_PRICE.diff||!S9_PRICE.diff.oils) return null;
        if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보|미기재/.test(f.service_note||'')) return null;
        var gk=(f.spec||'').trim(); if(!gk||S9_PRICE.diff.oils[gk]==null) return null;   // 규격이 가격표에 있을 때만
        return {type:'diff', grade:gk, rear:/뒤|리어/.test(sys)}; }
      if(/에어컨|냉매/.test(sys)){ if(!f.fluid_name && !f.capacity) return null; var gas=/134a/i.test(f.fluid_name||'')?'R134a':'1234yf'; return {type:'ac', gas:gas, cap:parseFloat(f.capacity)||0}; }
      if(/배터리/.test(sys)){ if(/고전압|HV|고압/i.test(sys)||/kwh/i.test(f.unit||'')||/고전압/.test(f.fluid_name||'')) return null; return {type:'battery', cap:parseFloat(f.capacity)||0}; }   // 고전압 배터리(kWh)는 12V 가격표 대상 아님
      return null;
    }
"""

# 제원표: BMW 틀의 마지막 줄(['엔진형식',…],['기통',…],['연식',…]) 자리에 들어감
SPEC_ROWS_TAIL = """          [(v.fuel==='Electric'?'배터리·모터':'엔진형식'),v.engine_type],['기통',v.cylinders],['최고출력',v.power],
          ['변속기',s9TransSpec(v)],['구동방식',S9_DRIVE_DEFAULT],
          ['연식',v.model_year]].filter(r=>r[1]);"""

# 목록 표의 출력 칸: '550 PS (2018~ 575 PS)' 처럼 괄호 보조 표기가 있으면 둘째 줄 작은 글씨로 (예전 랜드로버 번들 2026-10-13 수정분)
POWER_CELL_JS = r"""    function s9PowerCell(p){ p=(p==null?'':String(p)).trim(); if(!p) return '-';
      var m=p.match(/^([^(]*?)\s*(\(.+\))\s*$/); return m?(esc(m[1])+'<span class="s9-pw2">'+esc(m[2])+'</span>'):esc(p); }
"""


AT_RENAME_LINE = "            if(l.job_category==='자동변속기'){ var m=(l.job_name||'').match(/^자동변속기\\s*오일\\s*교환\\s*(?:\\((.+?)\\))?\\s*$/); if(m) l.job_name=(m[1]?m[1]:'자동변속기 오일')+' 교환/점검'; }"


def extra(p, m):
    """틀에 없는 랜드로버 전용 보정 (build_brand.py 가 공통 치환 뒤에 부른다)."""
    p.rep("<td>${esc(v.power)||'-'}</td>", "<td>${s9PowerCell(v.power)}</td>", 1, "목록 출력 칸")
    p.rep("    function s9PriceMatch(v,f){\n", POWER_CELL_JS + "    function s9PriceMatch(v,f){\n", 1, "s9PowerCell 넣을 자리")
    # 틀의 '레거시 분류 정규화'는 BMW 옛 작업명('자동변속기 오일 교환 (GA8HP)')을 '<형식> 교환/점검'으로 바꾼다. 랜드로버 DB 작업명('자동변속기 오일 교환 (ZF 8HP70)')은 예전처럼 그대로 보여야 하므로 그 한 줄을 뺀다
    p.rep(AT_RENAME_LINE + "\n", "", 1, "BMW 옛 변속기 작업명 변환")


def extra_css(m):
    return ("\n/* 랜드로버: 목록 출력 칸의 괄호 보조 표기 둘째 줄 */\n"
            f"#{m['root']} #s9Browse .s9-pw2{{display:block;white-space:normal;font-size:11.5px;line-height:1.3;color:#6b7280;margin-top:2px;max-width:120px}}\n")


def st_label_js(models):
    names = ",".join(f"'{m['series']}':'{m['kr']}'" for m in models)
    return ("    var S9_ST_NAMES={" + names + "};\n"
            "    function s9StLabel(series){ var s=String(series||''); return S9_ST_NAMES[s]||s.replace(/^[a-z]+_/,'').replace(/_/g,' ').toUpperCase(); }")
