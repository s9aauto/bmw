"""벤츠(mb) 브랜드 규칙 — tools/build_brand.py 가 BMW 4series 틀에 끼워 넣는 값과 코드 조각 (2026-12-28).

여기 있는 것은 '벤츠라서 BMW 와 다른 부분'뿐이다. 회원제·열람권·로그인·잠금 같은 공통 기능은 pages/4series.js 에 있다.
벤츠 규칙의 출처는 s9aauto/benz 의 2026-12-15 분리본(원본 benz_*_supabase_token_261109.html) — 동작을 그대로 옮겼고, 달라진 점은 아래 '옮기며 바꾼 것'에 적는다.

옮기며 바꾼 것
 1. 변속기 계열 판별: '9 G-TRONIC'·'7 G-TRONIC'처럼 숫자와 G 사이에 공백이 있는 표기도 인식 (예전에는 놓쳐서 작업명이 줄지 않았음)
 2. 'AMG SPEEDSHIFT MCT 9' 는 9단으로 표기 (예전에는 '7단' 배지가 붙었음)
 3. 소모품 탭에 넣는 변속기 오일 행의 분류명을 틀과 같은 '자동변속기 오일'로 (예전 '자동변속기오일')
 4. 차종 파일마다 조금씩 달랐던 변속기 규칙(A·B클래스, CVT 유무)을 하나로 합침 — 결과는 같음
 5. 전기차(연료 Electric)는 제원표의 '엔진형식' 줄 이름을 '배터리·모터'로 (예전에는 EQ 차종 파일에만 따로 적혀 있었음)
 6. 12V 배터리 가격표는 고전압 배터리 행에는 붙이지 않음 (틀의 규칙을 따름)
"""

KEY = "mb"                    # 카탈로그 브랜드 키 = 시리즈 키 접두어 (mb_e …)
VERSION_KEY = "benz"          # s9_page_versions 의 key · 저장소 이름(s9aauto/benz)
SHORT = "Benz"                # 제목·수정요청에 붙는 브랜드 표기
KR = "벤츠"
EYEBROW = "MERCEDES-BENZ"
PAGE_CLASS = "s9-mb-page"
SELECT_LABEL = "벤츠 차종 선택"
SELECT_URL_JS = '(window.__s9SelectUrl ? window.__s9SelectUrl() : "https://s9a.co.kr/benz_select")'
ITEM_BASE = "https://s9a.co.kr/benz_item/?idx="
ITEM_PATH = "benz_item"
PRICE_BRAND = "mb"
SUMMARY_LABEL = "차종"
FIX_PLACEHOLDER = "예: 5.5L 또는 MB 229.52 5W-30"
CONTRIB_SRC = "공식 매뉴얼(WIS·ASRA 등)"
CONTRIB_MEMO = "예: 4MATIC 포함 · 서브프레임 내림 · WIS 작업 기준"
TRANSFER_SUB = "VAT 포함"
# 작업명에서 배지로 뽑을 규격 표기 (정규식 본문, i 플래그)
JOB_CODE_RE = r"MB\s*\d{3}(?:\.\d+)+(?:\s*\/\s*\d{3}(?:\.\d+)+)?"
# 고장수리 작업시간을 차종에 붙일 때 모델명에서 떼는 말
MATCH_ENG_BASE = "var base=mt.replace(/4matic\\+?/g,'').replace(/해치백|세단|쿠페|카브리올레|f\\/l/g,'').replace(/\\s+/g,' ').trim();"


def series_kr(m):
    return f"{KR} {m['kr']}"


def labels_js(m):
    return f"""    // 고성능(AMG) 모델 판별 — 벤츠는 가격·작업시간 분기에 쓰지 않음 (변속기 계열은 오일·용량 탭의 변속기 규격에서 읽음)
    var S9_M_RE = /\\bAMG\\b/i;
    var S9_HYD_PS = {m['hyd']};   // 유압식 파워스티어링 세대(예: {{mb_e_w211:1}}) → 소모품에 파워스티어링 오일 표시
    function s9IsM(v){{ return !!v && S9_M_RE.test(v.model_type||''); }}
    var S9_LABEL = '{m['label']}';
    var S9_DRIVE_DEFAULT = '{m['drive']}';   // 4MATIC 이 아닌 모델의 구동방식
    function s9Model(mt){{ return String(mt||'').trim(); }}              // 벤츠 모델명은 클래스 표기를 이미 포함 ('E 220 d 4MATIC')
    function s9GenLabel(g){{ var t=String((g&&g.title)||'').replace(/\\s*\\(.*\\)\\s*$/,'').trim(); return t||S9_LABEL; }}       // 'E-Class (W214)' → 'E-Class', 'EQE 세단 (V295)' → 'EQE 세단'
    function s9GenTitle(g){{ return ('{SHORT} '+String((g&&g.title)||'')).trim(); }}"""


TRANS_JS = r"""    // 오일·용량 탭의 '변속기' 행(spec)에서 벤츠 변속기 계열을 뽑는다 → 작업명 보정 · 가격표 매칭 · 제원표 공용
    function s9TransSpec(v){ var fl=(v&&v.fluids)||[];
      for(var i=0;i<fl.length;i++){ if(/변속기/.test(fl[i].system||'')) return (fl[i].spec||''); } return ''; }
    function s9TransFamily(v){ var t=s9TransSpec(v);
      if(/SPEEDSHIFT/i.test(t)){ if(/MCT|TCT|PLUS/i.test(t)) return (/9\s?G|9단|MCT\s*9/i.test(t)?'AMG-9G':'AMG-7G'); return (/8\s?G|8단|9\s?G|9단/i.test(t)?(/9\s?G|9단/i.test(t)?'AMG-9G':'AMG-DCT8'):'AMG-DCT7'); }
      if(/8\s?G-?DCT/i.test(t)) return '8G-DCT';
      if(/7\s?G-?DCT/i.test(t)) return '7G-DCT';
      if(/9\s?G/i.test(t)) return '9G-TRONIC';
      if(/7\s?G/i.test(t)) return '7G-TRONIC';
      if(/5\s?G/i.test(t)) return '5G-TRONIC';
      if(/CVT|AUTOTRONIC/i.test(t)) return 'CVT';
      return ''; }
    var S9_TRANS_LABEL={'AMG-DCT7':'AMG SPEEDSHIFT DCT 7G','AMG-DCT8':'AMG SPEEDSHIFT DCT 8G','AMG-9G':'AMG SPEEDSHIFT 9G','AMG-7G':'AMG SPEEDSHIFT 7단','CVT':'AUTOTRONIC CVT'};   // 화면 표기용
    function s9FixAutoTrans(){
      try{
        for(var k in DATA.variants){ var v=DATA.variants[k]; var L=v.labor||[]; var fam=s9TransFamily(v); if(!fam) continue;
          for(var i=0;i<L.length;i++){ var l=L[i];
            if(l.job_category!=='자동변속기' && l.job_category!=='AT') continue;
            var nm=(l.job_name||'');
            if(/DCT|TRONIC|SPEEDSHIFT/i.test(nm)) continue;   // 작업명에 이미 변속기 형식이 있으면 그대로 둔다
            l.job_name_full=nm; var mb_=(nm.match(/MB\s*\d{3}\.\d+/)||[''])[0]; l.job_name='자동변속기 오일 교환'; l.job_tag=(S9_TRANS_LABEL[fam]||fam)+(mb_?' · '+mb_:'');   // 짧은 작업명 + 배지(계열·규격), 표준시간은 DB 값 그대로
          }
        }
      }catch(e){ console.warn('[S9] 자동변속기 보정 실패', e); }
    }
"""

CONSUMABLES_JS = r"""    function s9AddFluidConsumables(){
      try{
        function pno(s){ var m=(s||'').match(/부품번호\s*(A?\s?[0-9][0-9 ]{6,}[0-9])/); return m?m[1].trim():''; }
        function grade(f){ return (f.spec||'').trim(); }   // 벤츠: 규격(MB 235.x 등)을 그대로 표기
        var HYD_PS=S9_HYD_PS; // 유압식 PS 세대만 파워스티어링 오일 포함
        for(var k in DATA.variants){ var v=DATA.variants[k]; var fl=v.fluids||[]; var add=[];
          var hasDiff=(v.consumables||[]).some(function(c){return c.part_category==='디퍼런셜';});
          var hasTc=(v.consumables||[]).some(function(c){return c.part_category==='트랜스퍼케이스 오일';});
          var hasCat=function(cat){ return (v.consumables||[]).some(function(c){return c.part_category===cat;}); };
          var hasSpecRow=(v.consumables||[]).some(function(c){return /^권장규격/.test(c.part_name||'');});
          function find(re){ for(var i=0;i<fl.length;i++){ if(re.test(fl[i].system||'')) return fl[i]; } return null; }
          var eo=find(/엔진오일/);
          if(eo && eo.spec && !hasSpecRow){ add.push({part_category:'엔진오일', part_name:'권장규격 ('+eo.spec+(eo.viscosity?(' '+eo.viscosity):'')+')', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          fl.forEach(function(f){ if(hasDiff) return; if(!/디퍼런셜/.test(f.system||'')) return; if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보/.test(f.service_note||'')) return;
            var rear=/뒤|리어|rear/i.test(f.system||''); var g=grade(f);
            add.push({part_category:'디퍼런셜', part_name:(rear?'리어':'프론트')+' 디퍼런셜 오일'+(g?(' ('+g+')'):''), position:null, oem_part_no:pno(f.service_note), aftermarket_part_no:'', buy_url:''}); });
          var at=find(/자동변속기/);
          if(at && at.fluid_name && at.fluid_name!=='-' && !hasCat('자동변속기 오일') && !hasCat('자동변속기오일')){ add.push({part_category:'자동변속기 오일', part_name:at.fluid_name+(at.spec?(' · '+at.spec):''), position:null, oem_part_no:pno(at.service_note), aftermarket_part_no:'', buy_url:''}); }
          var tc=find(/트랜스퍼/);
          if(tc && !hasTc && tc.fluid_name && tc.fluid_name!=='-' && !/미적용|미확보/.test(tc.service_note||'')){
            add.push({part_category:'트랜스퍼케이스 오일', part_name:tc.fluid_name, position:null, oem_part_no:pno(tc.service_note), aftermarket_part_no:'', buy_url:''}); }
          if(!hasCat('브레이크액')) add.push({part_category:'브레이크액', part_name:'브레이크액 DOT 4+ (MB 331.0)', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''});
          if(HYD_PS[v.generation_key] && !hasCat('파워스티어링 오일')){ add.push({part_category:'파워스티어링 오일', part_name:'파워스티어링 오일 (MB 236.3)', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          var cl=find(/냉각수/);
          if(cl && !hasCat('냉각수')){ var cnm=(cl.fluid_name&&cl.fluid_name!=='-')?cl.fluid_name:(cl.spec||''); if(cnm==='냉각수') cnm='';
            add.push({part_category:'냉각수', part_name:'냉각수'+(cnm?(' ('+cnm+')'):''), position:null, oem_part_no:pno(cl.service_note), aftermarket_part_no:'', buy_url:''}); }
          if(add.length){ var merged=(v.consumables||[]).concat(add);
            var ORD={'엔진오일':0,'에어컨,히터 필터':1,'에어컨, 히터 필터':1,'연료필터':2,'프론트 브레이크':3,'리어 브레이크':4,'디퍼런셜':5,'자동변속기 오일':6,'트랜스퍼케이스 오일':7,'브레이크액':8,'파워스티어링 오일':9,'냉각수':10};
            v.consumables = merged.map(function(c,idx){var o=ORD[c.part_category]; return {c:c,i:idx,o:(o==null?11:o)};}).sort(function(a,b){return (a.o-b.o)||(a.i-b.i);}).map(function(x){return x.c;}); }
        }
      }catch(e){ console.warn('[S9] 소모품 추가 실패', e); }
    }
"""

# 내장 가격표의 변속기·디퍼런셜·트랜스퍼 줄 (엔진오일·냉각수·에어컨·배터리는 BMW 틀과 같은 표)
PRICE_TDT = """      // 벤츠 변속기 오일 가격 — 정해지면 'S9 가격표 관리자'(브랜드 mb)에 등록하거나 아래 형식으로 추가. 추가하면 '가격표 ▸' 버튼이 켜짐
      //   key : '7G-DCT' | '8G-DCT' | 'AMG-DCT7' | 'AMG-DCT8' | '7G-TRONIC' | '9G-TRONIC' | 'AMG-9G' | 'CVT'
      //   예) {key:'7G-DCT',label:'7G-DCT (724.0)',price:0,note:'DCT 오일 · 필터 · 교환/레벨링',time:0,method:''}
      trans:[],
      diff:null,       // 4MATIC 디퍼런셜 — 가격 미정(준비중)
      transfer:null,   // 4MATIC 트랜스퍼 — 가격 미정(준비중)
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
        var gk=(f.spec||'').trim(); if(!gk||S9_PRICE.diff.oils[gk]==null) return null;   // 규격(MB 239.71 등)이 가격표에 있을 때만
        return {type:'diff', grade:gk, rear:/뒤|리어/.test(sys)}; }
      if(/에어컨|냉매/.test(sys)){ if(!f.fluid_name && !f.capacity) return null; var gas=/134a/i.test(f.fluid_name||'')?'R134a':'1234yf'; return {type:'ac', gas:gas, cap:parseFloat(f.capacity)||0}; }
      if(/배터리/.test(sys)){ if(/고전압|HV|고압/i.test(sys)) return null; return {type:'battery', cap:parseFloat(f.capacity)||0}; }
      return null;
    }
"""

# 제원표: BMW 틀의 마지막 줄(['엔진형식',…],['기통',…],['연식',…]) 자리에 들어감
SPEC_ROWS_TAIL = """          [(v.fuel==='Electric'?'배터리·모터':'엔진형식'),v.engine_type],['기통',v.cylinders],['최고출력',v.power],
          ['변속기',s9TransSpec(v)],['구동방식',/4MATIC/i.test(v.model_type||'')?'사륜구동 (4MATIC)':S9_DRIVE_DEFAULT],
          ['연식',v.model_year]].filter(r=>r[1]);"""


def st_label_js(models):
    names = ",".join(f"'{m['series']}':'{m['kr']}'" for m in models)
    return ("    var S9_ST_NAMES={" + names + "};\n"
            "    function s9StLabel(series){ var s=String(series||''); return S9_ST_NAMES[s]||s.replace(/^[a-z]+_/,'').replace(/_/g,' ').toUpperCase(); }")
